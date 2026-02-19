import profilePic from '../assets/profile_picture.jpg'
import myresume from '../assets/Kabilan_MERN_Stack_Developer_Resume.pdf'

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  {
    name: 'GitHub',
    href: 'https://github.com/kabimurugan',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/kabilan-m-93a223317/',
  },
]

export const profile = {
  name: 'Kabilan',
  image: profilePic,
}

export const contactInfo = {
  email: 'kabimurugan5@email.com',
  location: 'Chennai',
}

export const resume = {
  href: myresume,
  fileName: 'Kabilan-Resume.pdf',
}

export const skillGroups = [
  {
    title: 'Frontend',
    items: [
      { name: 'React.js', icon: 'react' },
      { name: 'JavaScript (ES6+)', icon: 'javascript' },
      { name: 'HTML5', icon: 'html' },
      { name: 'CSS3', icon: 'css' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: 'node' },
      { name: 'Express.js', icon: 'express' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'JWT Authentication', icon: 'jwt' },
      { name: 'REST APIs', icon: 'api' },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Git & GitHub', icon: 'git' },
      { name: 'Postman', icon: 'postman' },
      { name: 'VS Code', icon: 'vscode' },
    ],
  },
]

export const projects = [
  {
    title: 'Employee Management System (MERN)',
    role: 'Full-Stack Developer',
    gradient: 'from-emerald-400/20 to-cyan-500/10',
    tags: ['JWT Authentication', 'Role-Based Access', 'CRUD Operations', 'Dashboard'],
    description: [
      'Built a full-stack Employee Management System using the MERN stack.',
      'Implemented secure JWT-based authentication with role-based access control.',
      'Developed complete CRUD functionality for managing employee records.',
      'Created a responsive admin dashboard with search and filtering features.',
      'Applied password hashing and backend validation for data security.',
    ],
    highlights: [
      'Authentication & Authorization',
      'Role-Based Permissions',
      'Secure REST APIs',
      'Responsive Dashboard UI',
    ],
    tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'bcrypt'],
    githubUrl: 'https://github.com/kabimurugan/EMS-Frontend',
    liveUrl: 'https://ems-frontend-smoky.vercel.app/',
  },

  {
    title: 'Apple Website UI Clone',
    role: 'Frontend Developer',
    gradient: 'from-gray-400/20 to-slate-500/10',
    tags: ['UI Clone', 'Responsive Design', 'Modern Layout'],
    description: [
      'Recreated the Apple website landing page using React.',
      'Built fully responsive layouts for desktop, tablet, and mobile devices.',
      'Focused on pixel-perfect UI implementation and smooth layout structure.',
      'Implemented reusable React components for scalable UI development.',
    ],
    highlights: [
      'Pixel-Perfect UI',
      'Responsive Design',
      'Component-Based Architecture',
      'Modern Layout Techniques',
    ],
    tech: ['React', 'CSS', 'Flexbox', 'Grid'],
    githubUrl: 'https://github.com/kabimurugan/Apple-Clone',
    liveUrl: 'https://apple-clone-dig8.vercel.app/',
  },

  {
    title: 'Movie App (API-Based)',
    role: 'Frontend Developer',
    gradient: 'from-purple-400/20 to-indigo-500/10',
    tags: ['API Integration', 'Dynamic Data', 'Movie Database'],
    description: [
      'Developed a movie browsing application using React.',
      'Integrated external Movie API to fetch and display real-time movie data.',
      'Implemented search functionality and dynamic rendering of movie details.',
      'Managed API calls using asynchronous JavaScript and state management.',
    ],
    highlights: [
      'API Integration',
      'Dynamic Rendering',
      'Search Functionality',
      'Async Data Handling',
    ],
    tech: ['React', 'REST API', 'JavaScript', 'CSS'],
    githubUrl: 'https://github.com/kabimurugan/movie-app',
    liveUrl: 'https://movie-app-five-ebon-16.vercel.app/',
  },
]
