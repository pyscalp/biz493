/**
 * @typedef {Object} NavLinkItem
 * @property {string} name
 * @property {string} path
 */

/**
 * @type {NavLinkItem[]}
 */
export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact', path: '/contact' },
];

/**
 * @typedef {Object} ServiceItem
 * @property {string} name
 * @property {string} description
 * @property {string} icon
 */

/**
 * @type {ServiceItem[]}
 */
export const SERVICES_DATA = [
  {
    name: 'Custom Website Design',
    description: 'Crafting unique, visually stunning websites tailored to your brand identity and business goals.',
    icon: 'Monitor',
  },
  {
    name: 'E-commerce Solutions',
    description: 'Building robust online stores with secure payment gateways to boost your sales and reach.',
    icon: 'ShoppingCart',
  },
  {
    name: 'Responsive Development',
    description: 'Ensuring your website looks and performs flawlessly on all devices, from desktops to smartphones.',
    icon: 'Smartphone',
  },
  {
    name: 'SEO Optimization',
    description: 'Implementing strategies to improve your search engine ranking and drive organic traffic.',
    icon: 'Search',
  },
  {
    name: 'Website Maintenance',
    description: 'Providing ongoing support, updates, and security checks to keep your site running smoothly.',
    icon: 'Settings',
  },
  {
    name: 'Content Management',
    description: 'Empowering you with easy-to-use tools to manage and update your website content effortlessly.',
    icon: 'Edit',
  },
];

/**
 * @typedef {Object} TestimonialItem
 * @property {string} quote
 * @property {string} author
 * @property {string} title
 */

/**
 * @type {TestimonialItem[]}
 */
export const TESTIMONIALS_DATA = [
  {
    quote: "Website Builder transformed our online presence! The process was smooth, and the result exceeded our expectations. Highly recommend their professional services.",
    author: "Jane Doe",
    title: "CEO, Innovate Corp",
  },
  {
    quote: "The team at Website Builder is incredibly talented and responsive. They delivered a beautiful, functional e-commerce site that has significantly boosted our sales.",
    author: "John Smith",
    title: "Founder, FreshBites Organics",
  },
  {
    quote: "From concept to launch, Website Builder provided exceptional support. Our new site is fast, mobile-friendly, and perfectly captures our brand. A true pleasure to work with!",
    author: "Sarah Chen",
    title: "Marketing Director, Global Solutions",
  },
];

/**
 * @typedef {Object} TeamMember
 * @property {string} name
 * @property {string} role
 * @property {string} description
 * @property {string} image
 */

/**
 * @type {TeamMember[]}
 */
export const TEAM_MEMBERS = [
  {
    name: "Alex Johnson",
    role: "Chief Executive Officer",
    description: "Visionary leader passionate about empowering businesses with powerful online tools.",
    image: "/images/placeholder-1.svg" // Placeholder, ideally a human photo
  },
  {
    name: "Maria Rodriguez",
    role: "Lead Web Developer",
    description: "Expert in crafting robust and scalable web solutions with a keen eye for detail.",
    image: "/images/placeholder-2.svg" // Placeholder
  },
  {
    name: "David Lee",
    role: "Creative Director",
    description: "Bringing designs to life with innovative aesthetics and user-centric experiences.",
    image: "/images/placeholder-3.svg" // Placeholder
  },
  {
    name: "Emily White",
    role: "Customer Success Manager",
    description: "Dedicated to ensuring clients achieve their online goals and have a seamless experience.",
    image: "/images/placeholder-4.svg" // Placeholder
  },
];

/**
 * @typedef {Object} GalleryItem
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 * @property {string} category
 */

/**
 * @type {GalleryItem[]}
 */
export const GALLERY_ITEMS = [
  { id: '1', src: '/images/placeholder-1.svg', alt: 'E-commerce Store Design', category: 'E-commerce' },
  { id: '2', src: '/images/placeholder-2.svg', alt: 'Corporate Website', category: 'Business' },
  { id: '3', src: '/images/placeholder-3.svg', alt: 'Portfolio Showcase', category: 'Portfolio' },
  { id: '4', src: '/images/placeholder-4.svg', alt: 'Blog Design', category: 'Blog' },
  { id: '5', src: '/images/placeholder-5.svg', alt: 'Landing Page', category: 'Marketing' },
  { id: '6', src: '/images/placeholder-6.svg', alt: 'Service Provider Site', category: 'Business' },
  { id: '7', src: '/images/placeholder-1.svg', alt: 'Online Course Platform', category: 'E-learning' },
  { id: '8', src: '/images/placeholder-2.svg', alt: 'Event Website', category: 'Marketing' },
];

/**
 * @typedef {Object} PricingPlan
 * @property {string} name
 * @property {string} price
 * @property {string} period
 * @property {string[]} features
 * @property {boolean} isPopular
 */

/**
 * @type {PricingPlan[]}
 */
export const PRICING_PLANS = [
  {
    name: 'Basic',
    price: '$49',
    period: 'month',
    features: [
      '1 Page Website',
      'Responsive Design',
      'Basic SEO Setup',
      'Standard Support',
      '5GB Storage'
    ],
    isPopular: false,
  },
  {
    name: 'Pro',
    price: '$99',
    period: 'month',
    features: [
      'Up to 5 Pages',
      'Advanced Responsive Design',
      'Full SEO Optimization',
      'Priority Support',
      '20GB Storage',
      'Blog Integration'
    ],
    isPopular: true,
  },
  {
    name: 'Enterprise',
    price: '$249',
    period: 'month',
    features: [
      'Unlimited Pages',
      'Custom Design & Development',
      'E-commerce Functionality',
      'Dedicated Account Manager',
      'Unlimited Storage',
      'Advanced Analytics'
    ],
    isPopular: false,
  },
];