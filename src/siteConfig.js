// Studio identity and founder profiles.
import kuldeepPortrait from '../kuldeep.jpeg';
import debajyotiPortrait from '../debajyoti.jpg';

export const siteConfig = {
  brand: 'FORM / STUDIO',
  location: 'India',
  team: [
    {
      name: 'Kuldeep Singh Rajput',
      image: kuldeepPortrait,
      role: 'Software Engineering & Product Development',
      bio: 'I work across software engineering and product development, building practical applications with a focus on backend systems, full-stack development and AI integrations.',
      experience: [
        ['BNY Mellon', 'Software Development Engineer Intern'],
        ['Matiks', 'Product & Growth Strategy Intern'],
      ],
      expertise: [
        { group: 'Backend', skills: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate / JPA', 'REST APIs', 'Node.js', 'AI / LLM Integration', 'Transactional Outbox'] },
        { group: 'Frontend', skills: ['React', 'TypeScript'] },
        { group: 'Databases & Tools', skills: ['PostgreSQL', 'MongoDB', 'Docker'] },
      ],
      linkedin: 'https://www.linkedin.com/in/kuldeep-singh-rajput2004/',
      github: 'https://github.com/kuldeepbana200',
    },
    {
      name: 'Debajyoti Chatterjee',
      image: debajyotiPortrait,
      role: 'Full-Stack Development & Engineering',
      bio: 'I enjoy building practical software systems, from web applications and responsive interfaces to backend services that make business operations simpler and more efficient.',
      experience: [
        ['ILNB Finserv', 'Software & Business Development Intern, May - July 2025'],
      ],
      expertise: [
        { group: 'Backend', skills: ['Node.js', 'Express.js', 'Django', 'Python'] },
        { group: 'Frontend', skills: ['Next.js', 'React.js', 'TypeScript', 'JavaScript'] },
        { group: 'Platforms & Tools', skills: ['PostgreSQL', 'Appwrite', 'Tailwind CSS', 'Motion', 'CMS Admin Panel'] },
        { group: 'Product & Delivery', skills: ['SEO Optimization', 'Stakeholder Management'] },
      ],
      linkedin: 'https://www.linkedin.com/in/debajyoti-chatterjee-96ba0623b/',
      github: 'https://github.com/MyselfDebajyoti',
    },
  ],
};
