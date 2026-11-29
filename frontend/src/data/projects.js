import {
  FiBarChart2,
  FiBriefcase,
  FiCalendar,
  FiHome,
  FiMapPin,
  FiPackage,
  FiShoppingCart,
} from 'react-icons/fi'

export const projects = [
  {
    id: 1,
    title: 'AB Enterprises Private Limited',
    category: 'Business Platform',
    status: 'Business Website',
    shortDescription:
      'A professional and responsive business website presenting the services, business information and digital presence of AB Enterprises Private Limited through a modern web interface.',
    description:
      "Developed a professional and responsive business website for AB Enterprises Private Limited, designed to present the company's services, business information, and digital presence through a modern web interface. The website focuses on professional presentation, intuitive navigation, responsive layouts, and a user-friendly browsing experience.",
    howWeCreated:
      'We built this website as a single-page application using React and Vite for a fast, modern development workflow. The interface was styled with Tailwind CSS to create a clean, fully responsive layout that adapts smoothly across desktop, tablet and mobile screens. React Router was used to organize the site into dedicated pages such as Home, About Us, Services, Products and Contact, while Lucide icons were integrated for a consistent visual language. The finished site was deployed on Vercel for fast and reliable hosting.',
    tech: ['React', 'Vite', 'React Router', 'Tailwind CSS', 'Lucide Icons'],
    features: [
      'Company services presentation',
      'Product catalogue with search',
      'Quote request flow',
      'Dedicated multi-page navigation',
      'Responsive business layout',
      'Company contact information',
    ],
    gradient: 'from-primary/20 to-accent/10',
    icon: FiBriefcase,
    image: '/projects/ab-enterprises.jpg',
    liveUrl: 'https://ab-enterprises-five.vercel.app/',
    githubUrl: 'https://github.com/Yogeshkale96/ABEnterprises',
  },
  {
    id: 2,
    title: 'Aaple Gram Panchayat',
    category: 'Web Application',
    status: 'Web Application',
    shortDescription:
      'A digital platform designed to present Gram Panchayat information and make important local information easier to access and manage.',
    description:
      'Aaple Gram Panchayat focuses on bringing local administrative information into a structured digital environment. The platform can organize important Panchayat information, notices, services and related records in an accessible interface.',
    howWeCreated:
      'We created Aaple Gram Panchayat as a responsive web application to digitize Gram Panchayat records and make them accessible to villagers. The frontend was built with React and Tailwind CSS to ensure it works smoothly on both mobile phones and desktop computers, which is essential for rural users. The backend was developed with Node.js and Express, exposing REST APIs for notices, services, schemes and Panchayat information. We used MySQL to store structured records such as notices, citizen details and service requests. An admin panel was added so Panchayat officials can publish notices, update information and manage service requests, while a public-facing interface lets citizens browse notices and services without logging in.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    features: [
      'Panchayat information management',
      'Digital information presentation',
      'Administrative content management',
      'Responsive public interface',
      'Structured data management',
      'Service and notice presentation',
    ],
    gradient: 'from-secondary/20 to-accent/10',
    icon: FiHome,
    image: '/projects/aaple-gram-panchayat.svg',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 3,
    title: 'Dairy B2B & B2C Platform',
    category: 'Full Stack',
    status: 'B2B + B2C Platform',
    shortDescription:
      'A dairy product platform supporting both business-to-business and direct-to-consumer selling with product, order and accountability workflows.',
    description:
      'This platform is designed around a dairy business model where products can be offered to business customers as well as individual customers. The system brings product management, B2B and B2C ordering, customer handling and accountability into one digital platform.',
    howWeCreated:
      'We developed this platform as a full-stack application for a dairy business selling to both business and individual customers. The frontend was built with React and Tailwind CSS for a responsive catalogue and ordering interface. The backend uses Node.js and Express to expose REST APIs for products, orders and customers, with a MySQL database storing product details, order records and customer information. Separate B2B and B2C ordering workflows were implemented alongside customer management and sales accountability features.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    features: [
      'B2B product selling',
      'B2C product selling',
      'Product catalogue',
      'Customer management',
      'Order management',
      'Sales accountability',
      'Business-oriented workflows',
    ],
    gradient: 'from-accent/20 to-secondary/10',
    icon: FiShoppingCart,
    image: '/projects/dairy-b2b-b2c.svg',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 4,
    title: 'Disposal & Catering Product Platform',
    category: 'Business Platform',
    status: 'Business Management Platform',
    shortDescription:
      'A product and ordering platform for managing disposable products such as glasses, plates and other catering-use items with quantity and order tracking.',
    description:
      'This platform is designed for businesses dealing with disposable and catering-use products. Different product types, designs, quantities and orders can be organized digitally, allowing businesses to manage products and customer requirements in a structured way.',
    howWeCreated:
      'We developed this platform as a full-stack business application to help a disposable and catering products business manage their catalogue and orders digitally. The frontend was built with React and Tailwind CSS, providing an intuitive interface for browsing products by category (glasses, plates, etc.), viewing different designs and placing orders. The backend was implemented with Node.js and Express, exposing REST APIs for product management, order management and customer handling. We used MySQL to store product details, stock quantities, customer information and order records. An admin dashboard was added so the business owner can add new products, update quantities, track orders and maintain accountability of stock and sales, replacing the manual register-based process they used before.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    features: [
      'Disposable product catalogue',
      'Different glass and plate designs',
      'Product quantity management',
      'Order management',
      'Product counting and accountability',
      'Business customer handling',
      'Category-based product organization',
    ],
    gradient: 'from-accent/20 to-primary/10',
    icon: FiPackage,
    image: '/projects/disposal-catering.svg',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 5,
    title: 'Event Management System',
    category: 'Full Stack',
    status: 'Full Stack Application',
    shortDescription:
      'A complete event management platform designed to manage events, participants, registrations and event-related information from a centralized system.',
    description:
      'The Event Management System is designed to simplify the complete event management workflow. It provides a structured interface for creating and managing events, handling participants, maintaining event information and organizing event-related activities.',
    howWeCreated:
      'We built this system as a full-stack web application using the MERN-style stack with React on the frontend and Node.js + Express on the backend. The frontend was developed with React and styled using Tailwind CSS for a responsive, modern UI. We designed a normalized MySQL database schema to store events, participants and registrations, and exposed REST APIs through Express to handle all CRUD operations. The admin interface was created to allow event organizers to create events, manage participant lists and track registrations in real time. Authentication and role-based access were added so that admins and participants have separate views and permissions.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    features: [
      'Event creation and management',
      'Participant management',
      'Event registration workflow',
      'Centralized event information',
      'Admin management interface',
      'Structured database management',
    ],
    gradient: 'from-primary/20 to-secondary/10',
    icon: FiCalendar,
    image: '/projects/event-management.svg',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 6,
    title: 'Local Home Services Platform',
    category: 'Service Platform',
    status: 'Local Services Platform',
    shortDescription:
      'A location-focused service platform connecting customers with home-based services available within their local area.',
    description:
      'The platform is designed around local service discovery. Customers can explore services available in their area and connect with service providers for home-based requirements. The concept focuses on making nearby services easier to discover and manage digitally.',
    howWeCreated:
      'We designed this platform around local service discovery. The frontend was built with React and Tailwind CSS so customers can browse services available in their area on any device. Node.js and Express provide REST APIs for service categories, service providers and home service requests, backed by a MySQL database. The interface organizes services by category and area and connects customers with providers for home-based requirements.',
    tech: ['React', 'Node.js', 'Express', 'MySQL', 'Tailwind CSS'],
    features: [
      'Local service discovery',
      'Area-based service presentation',
      'Service provider information',
      'Home service requests',
      'Customer-service provider interaction',
      'Service category organization',
    ],
    gradient: 'from-secondary/20 to-primary/10',
    icon: FiMapPin,
    image: '/projects/local-home-services.svg',
    liveUrl: '#',
    githubUrl: '#',
  },
  {
    id: 7,
    title: 'Business Management Dashboard',
    category: 'Dashboard',
    status: 'Management Dashboard',
    shortDescription:
      'A management interface for presenting business data, statistics, products, orders and operational information in one place.',
    description:
      'A structured dashboard concept designed to help businesses manage operational information through a centralized interface. The dashboard focuses on clear data presentation, management workflows and useful business insights.',
    howWeCreated:
      'We created this dashboard as a centralized management interface using React and Tailwind CSS for a clean, data-focused layout. Node.js and Express APIs serve business statistics, product information and order data from a MySQL database, bringing operational information together in one responsive dashboard for clear business insights.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MySQL'],
    features: [
      'Business statistics',
      'Product information',
      'Order information',
      'Data management',
      'Responsive dashboard UI',
      'Centralized business overview',
    ],
    gradient: 'from-primary/20 to-accent/10',
    icon: FiBarChart2,
    image: '/projects/business-dashboard.svg',
    liveUrl: '#',
    githubUrl: '#',
  },
]
