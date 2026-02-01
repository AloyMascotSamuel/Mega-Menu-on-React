import type { NavItem, ProductNavItem, SolutionsNavItem, CompanyNavItem, ForHotelsNavItem } from "../../types";

export const NAV_ITEMS: NavItem[] = [
    {name : 'products', path : '/'},
    {name : 'solutions', path : '/solutions'},
    {name : 'company', path : '/company'},
    {name : 'for hotels', path : '/for-hotels'},
    {name : 'pricing', path : '/pricing'},
    {name: 'watch demo', path : '/watch-demo'},
]

export const PRODUCT_NAV_ITEMS: ProductNavItem[] = [
    {name : 'overview', path : '/products/overview', description : 'Get a comprehensive overview of our product features and capabilities.', image: '/navItem1-1st.avif'},
    {name : 'features', path : '/products/features', description : 'Explore the wide range of features designed to enhance your experience.', image: '/navItem1-2nd.avif'},
    {name : 'integrations', path : '/products/integrations', description : 'Discover how our product seamlessly integrates with your existing tools.', image: '/navItem1-3rd.avif'},
    {name : 'security', path : '/products/security',    description : 'Learn about the robust security measures we have in place to protect your data.', image: '/navItem1-4th.avif'},
]

export const SOLUTION_NAV_ITEMS: SolutionsNavItem[] = [
    {name : 'by industry', path : '/solutions/by-industry', description : 'Explore solutions tailored to specific industries.', image: '/navItem2-1st.avif'},
    {name : 'by role', path : '/solutions/by-role', description : 'Find solutions designed for specific user roles.', image: '/navItem2-2nd.avif'},
    {name : 'customer stories', path : '/solutions/customer-stories', description : 'Read real-world success stories from our customers.', image: '/navItem2-3rd.avif'},
    {name : 'resources', path : '/solutions/resources', description : 'Access helpful resources and guides.', image: '/navItem2-4th.avif'},
]


export const COMPANY_NAV_ITEMS: CompanyNavItem[] = [
    {name : 'about us', path : '/company/about-us', description : 'Learn more about our company, mission, and values.', image: '/navItem3-1st.avif'  },
    {name : 'careers', path : '/company/careers', description : 'Explore career opportunities with our company.', image: '/navItem3-2nd.avif'},  
    {name : 'blog', path : '/company/blog', description : 'Read the latest news and updates from our team.', image: '/navItem3-3rd.avif'},
    {name : 'contact', path : '/company/contact', description : 'Get in touch with us for any inquiries or support.', image: '/navItem3-4th.avif'},
]
export const FOR_HOTELS_NAV_ITEMS: ForHotelsNavItem[] = [
    {name : 'hotel solutions', path : '/for-hotels/hotel-solutions', image: '/navItem4-1st.avif'},
    {name : 'case studies', path : '/for-hotels/case-studies', image: '/navItem4-2nd.avif'},
    {name : 'pricing', path : '/for-hotels/pricing', image: '/navItem4-3rd.avif'},
    {name : 'contact sales', path : '/for-hotels/contact-sales', image: '/navItem4-4th.avif'},
]