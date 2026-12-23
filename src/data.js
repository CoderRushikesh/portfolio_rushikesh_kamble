// All website text lives here. Edit this file to change content.
export const profile = {
  name: 'Rushikesh Kamble',
  role: 'Java Backend & Full Stack Developer',
  tags: 'Spring Boot · Microservices · React · AWS',
  about: "I'm Rushikesh Kamble, an experienced Java backend and full stack developer. I build REST APIs and microservices with Spring Boot, and web applications with React. I enjoy solving problems such as secure login, payment flows and reliable data handling. I'm also the Founder of CreativNest, where I lead software development.",
  email: 'rushikamble462@gmail.com',
  linkedin: 'https://linkedin.com/in/rushikesh-kamble-605a38293',
  github: 'https://github.com/CoderRushikesh',
}

export const experience = [
  { title: 'Founder & Tech Lead, CreativNest', date: 'sep 2026 – Present',
    points: ['Founded CreativNest, a venture working across multiple niches. I oversee the teams work and lead software development, building the CreativNest website end to end.'] },
  
    { title: 'Freelance Full Stack Developer', date: 'Feb 2026 – Present',
    points: ['Built and deployed client platforms using React, Spring Boot and PostgreSQL, with secure login and admin dashboards.'] },
    
  { title: 'Java Developer Trainee · HulkHire Tech', date: 'Oct 2025 – Dec 2025',
    intro: 'Built payment services for a food-delivery platform using the PayPal sandbox.',
    points: ['Provider Service: order creation and payment capture with OAuth2, validation and API documentation, deployed on AWS EC2.',
             'Processing Service: transaction status management with MySQL, using Factory and Strategy design patterns.'] },
  { title: 'Full Stack Developer Intern · Robowaves', date: 'Feb 2025 – Aug 2025',
    points: ['Developed Spring Boot APIs and React components for a SaaS platform in an Agile team.'] },
]

// "folder" matches a folder inside src/screenshots
export const projects = [
  { name: 'Tejas Photography', folder: 'tejas-photography', url: 'https://tejasdolasphotography.online/',
    text: 'A booking platform where customers check available dates and send enquiries, and the admin manages bookings from a dashboard. Includes secure role-based login, double-booking prevention and WhatsApp confirmations.',
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'] },
  { name: 'Samrajya Makeover', folder: 'samrajya-makeover', url: 'https://samrajyamakeover.netlify.app/',
    text: 'A client website with customer registration, login and enquiries, plus an admin dashboard for users, sign-up trends and messages.',
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL', 'Docker'] },
  { name: 'KK Fire Services', folder: 'kk-fire-services', url: 'https://www.kkfireservices.in/',
    text: "Implemented secure login with Spring Security for a fire protection company's website.",
    tech: ['Java', 'Spring Boot', 'Spring Security'] },
]

export const skills = {
  Backend: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'REST APIs', 'Microservices', 'Kafka', 'Node.js'],
  Frontend: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'],
  Database: ['MySQL', 'PostgreSQL', 'Redis'],
  'Tools & Cloud': ['AWS EC2', 'Docker', 'Git', 'Maven', 'Postman', 'JUnit'],
}

export const education = [
  { title: 'Bachelor of Computer Science', place: 'Dr. Babasaheb Ambedkar Marathwada University, 2024' },
  { title: 'Full Stack Java Development', place: 'JSpiders, Pune' },
]
