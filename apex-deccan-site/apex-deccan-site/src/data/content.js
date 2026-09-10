// Local fallback content — mirrors what /api/services.php and
// /api/pricing.php will eventually return from MySQL. Keeping the
// shape identical means swapping the fallback for the live API
// requires no changes to the components that consume it.

export const services = [
  {
    id: 'landing-page',
    name: 'Landing Pages',
    blurb: 'High-converting single-page sites built to capture leads and drive sales. Mobile-first, fast-loading.',
  },
  {
    id: 'business-website',
    name: 'Business Websites',
    blurb: 'Professional multi-page corporate sites with contact forms, galleries, and CMS integration.',
  },
  {
    id: 'dynamic-website',
    name: 'Dynamic Websites',
    blurb: 'Database-driven sites with admin panels, user management, and real-time content updates.',
  },
  {
    id: 'ecommerce',
    name: 'E-Commerce Stores',
    blurb: 'Powerful online shops with payment gateways, inventory management, and order tracking.',
  },
  {
    id: 'seo',
    name: 'SEO Services',
    blurb: 'Keyword research, on-page and technical SEO, and monthly reporting to rank higher on Google.',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    blurb: 'Social media, PPC, email, and content marketing campaigns built around measurable ROI.',
  },
]

export const pricing = [
  { service: 'Landing Page', price: '₹4,999', includes: '1 Responsive Page, Contact Form, WhatsApp Chat, Basic SEO, Mobile-Friendly Design' },
  { service: 'Business Website', price: '₹9,999', includes: 'Up to 5 Pages, Responsive Design, Contact Form, WhatsApp Integration, Basic SEO, Google Map' },
  { service: 'Dynamic Website', price: '₹14,999', includes: 'Admin Panel, Database Integration, User Login, Dynamic Content Management, Responsive Design, Basic SEO' },
  { service: 'E-Commerce Website', price: '₹24,999', includes: 'Product Management, Shopping Cart, Payment Gateway Integration, Order Management, Customer Login, Responsive Design' },
  { service: 'Website Maintenance', price: '₹1,999', includes: 'Regular Updates, Security Monitoring, Bug Fixes, Website Backup, Performance Optimization' },
  { service: 'SEO', price: '₹4,999/month', includes: 'Keyword Research, On-Page SEO, Technical SEO, Google Search Console Setup, Monthly Performance Report' },
  { service: 'Digital Marketing', price: '₹5,999/month', includes: 'Social Media Marketing, Google Ads Support, Content Planning, Lead Generation, Monthly Report' },
  { service: 'Social Media Management', price: '₹6,999/month', includes: '12–15 Creative Posts/Month, Captions, Hashtags, Page Management, Engagement Support' },
  { service: 'Logo Design', price: '₹999', includes: '2 Logo Concepts, High-Resolution Files (PNG/JPG), Transparent Background, 2 Revisions' },
]

export const process = [
  { step: 1, title: 'Discovery', detail: 'Understand your goals & requirements' },
  { step: 2, title: 'Planning', detail: 'Strategy & project roadmap' },
  { step: 3, title: 'Design', detail: 'UI/UX wireframes & mockups' },
  { step: 4, title: 'Development', detail: 'Coding & building your solution' },
  { step: 5, title: 'Testing', detail: 'QA & quality assurance' },
  { step: 6, title: 'Launch', detail: 'Go live & ongoing support' },
]

export const contact = {
  email: 'apexdeccan@gmail.com',
  phone: '7842070497',
}
