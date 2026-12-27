import profileImage from '../assets/images/profile.jpg';

export const personalInfo = {
  name: 'Mohd Rahil Khan',
  email: 'khanmohdrahil44@gmail.com',
  profileImage,
  resume: './resume.pdf',
  social: {
    linkedin: 'https://www.linkedin.com/in/justrahil',
    github: 'https://github.com/supineboi',
  },
};

export const summary =
  'Full Stack Engineer with 4 years of experience building scalable SaaS platforms, AI-powered applications, high-volume data pipelines, and distributed background processing systems. Experienced in Node.js, React.js, AWS, DynamoDB, MongoDB, Agentic RAG, multi-agent systems, MCP, and OAuth 2.0. Skilled in designing AI-driven workflows, database migrations, payment integrations, and production-grade third-party API integrations.';

export const highlights = [
  { value: '4 years', label: 'Full-stack experience' },
  { value: 'Millions', label: 'Profiles processed in batch workflows' },
  { value: '8+', label: 'Marketing & SaaS integrations' },
];

export const skills = [
  {
    category: 'Programming',
    items: ['JavaScript (ES6+)', 'Python', 'PHP', 'C++'],
  },
  {
    category: 'Frontend',
    items: ['React.js', 'Next.js', 'TypeScript', 'Redux Toolkit', 'Three.js', 'React Three Fiber', 'GSAP', 'jQuery', 'Tailwind CSS'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'Express.js', 'Pug', 'EJS', 'Django', 'FastAPI', 'Drupal', 'BullMQ'],
  },
  {
    category: 'AI & Agentic Systems',
    items: ['Agentic RAG', 'LLM Tool Calling', 'Multi-Agent Systems'],
  },
  {
    category: 'Databases',
    items: ['MongoDB', 'PostgreSQL', 'MySQL', 'MS SQL', 'DynamoDB', 'Redis'],
  },
  {
    category: 'Cloud & APIs',
    items: ['AWS EC2', 'AWS ECS', 'AWS S3', 'AWS Lambda', 'AWS SNS', 'AWS CloudWatch', 'Docker', 'REST APIs', 'OAuth 2.0'],
  },
  {
    category: 'Third-Party Integrations',
    items: ['Meta Ads', 'Google Ads', 'LinkedIn Ads', 'HubSpot', 'Mailchimp', 'Klaviyo', 'Webflow'],
  },
  {
    category: 'Payments & Billing',
    items: ['Stripe Checkout', 'Razorpay Subscriptions', 'PhonePe Payments'],
  },
  {
    category: 'Tools & Platforms',
    items: ['Docker', 'Git', 'GitHub', 'Postman', 'VS Code', 'Jupyter Notebook'],
  },
];

export const projects = [
  {
    number: '01',
    name: 'TrashBillion',
    type: 'Personal project',
    status: 'In progress',
    description:
      'A satirical marketplace where waste becomes a tradable commodity. The project pairs a full-stack commerce experience with dark humour and a subtle environmental message.',
    details: [
      'Built authentication, listing, discovery, category, unit, inventory, order, and order-detail workflows.',
      'Integrated Stripe Checkout and webhook-based payment verification, with transactional and idempotent order fulfillment.',
      'Added a Gemini-powered support agent that can retrieve marketplace data and call application tools.',
      'Structured the application as a modular Express.js system with separated routes, controllers, Sequelize models, AI agent logic, and tool definitions.',
    ],
    stack: ['Node.js', 'Express', 'Pug', 'Sequelize', 'MySQL', 'Stripe', 'Gemini API'],
  },
  {
    number: '02',
    name: 'Agentic AI Assistant',
    type: 'Professional work · Fragmatic',
    status: 'Built',
    description:
      'An AI assistant for SaaS workflows that retrieves product and tenant context, reasons over relevant data, and performs approved actions through validated tools.',
    details: [
      'Implemented tenant-aware RAG retrieval and grounding checks using customer analytics and organization context.',
      'Added confirmation gates for sensitive updates and deletions to prevent unapproved mutations.',
      'Designed tool-driven workflows for actions such as creating audience segments and experiences.',
    ],
    stack: ['Agentic AI', 'RAG', 'Node.js', 'Tool calling', 'MCP', 'OAuth 2.0'],
  },
  {
    number: '03',
    name: 'Multi-agent Email Automation',
    type: 'Professional work · Fragmatic',
    status: 'Built',
    description:
      'A SaaS email automation platform that decomposes campaign workflows into specialized agents and modular execution steps.',
    details: [
      'Worked across campaign execution, audience targeting, scheduling, templates, and rule-based workflows.',
      'Built high-throughput background processing with BullMQ for reliable campaign execution and distributed batch workloads.',
      'Supported large audience workflows involving millions of user profiles.',
    ],
    stack: ['Node.js', 'BullMQ', 'Multi-agent AI', 'Redis', 'Email automation'],
  },
  {
    number: '04',
    name: 'Third-Party Integrations',
    type: 'Professional work · Fragmatic',
    status: 'Built',
    description:
      'Production integrations across advertising, CRM, email, website, analytics, and payment platforms, owned independently from authentication through synchronization and troubleshooting.',
    details: [
      'Integrated Meta Ads, Google Ads, LinkedIn Ads, HubSpot, Mailchimp, Klaviyo, and Webflow.',
      'Built OAuth 2.0 authorization, secure token lifecycle management, data synchronization, and resilient API workflows.',
      'Implemented multi-platform attribution and configurable UTM tracking for targeted audience and campaign workflows.',
      'Mentored team members on API integration patterns, authentication, testing, and production troubleshooting.',
    ],
    stack: ['OAuth 2.0', 'REST APIs', 'Meta Ads', 'Google Ads', 'LinkedIn Ads', 'HubSpot', 'Klaviyo', 'Webflow'],
  },
  {
    number: '05',
    name: 'Green Diary Farm',
    type: 'Freelance project',
    status: 'Delivered',
    description:
      'A Django-based e-commerce platform with an operational admin dashboard for a farm business.',
    details: [
      'Integrated MS SQL and the PhonePe payment gateway.',
      'Built admin workflows for invoicing, order management, inventory tracking, and reporting.',
    ],
    stack: ['Python', 'Django', 'MS SQL', 'PhonePe'],
  },
];

export const experience = [
  {
    role: 'Software Developer',
    company: 'Fragmatic',
    period: 'Oct 2023 — Sep 2026',
    kind: 'Full-time',
    points: [
      'Built an agentic RAG assistant that retrieves product data, analyzes context, and executes approved actions through validated tools.',
      'Implemented tenant-aware retrieval and grounding checks, using relevant customer analytics and organization data to reduce unsupported model responses.',
      'Designed safety controls requiring explicit user confirmation before AI-generated updates or deletions.',
      'Engineered a multi-agent email automation SaaS with specialized workflows for campaign execution, targeting, scheduling, templates, and rules.',
      'Owned third-party integrations end to end, including API design, OAuth authentication, token lifecycle, synchronization, troubleshooting, and team mentoring.',
      'Designed Node.js and BullMQ background processing for reliable campaign execution and distributed batch processing across millions of profiles.',
      'Led migration from MongoDB/Mongoose to DynamoDB/Dynamoose, adding reusable data abstractions, custom ORM extensions, Redis caching, and tenant isolation.',
      'Architected OAuth 2.0 flows with dynamic client registration and token exchange for secure OpenAI MCP integrations.',
      'Built Next.js applications and internal tools covering token-based authentication, 2FA, AWS cost monitoring, stress testing, and performance optimization.',
      'Built advanced audience segmentation and attribution pipelines using Meta, Google, and LinkedIn campaign data with configurable UTM tracking.',
      'Implemented Razorpay subscription billing, including recurring plans, upgrades, prorations, add-on credits, and cancellation workflows.',
    ],
  },
  {
    role: 'Associate Software Developer',
    company: 'OpenSense Labs',
    period: 'Jul 2023 — Oct 2023',
    kind: 'Full-time',
    points: [
      'Developed Drupal applications using custom modules and theming, with responsive and accessible interfaces.',
      'Implemented scheduled and streaming background-job pipelines for large-scale CSV exports.',
    ],
  },
  {
    role: 'Full Stack Engineer',
    company: 'Freelance',
    period: 'Oct 2022 — Jul 2023',
    kind: 'Independent',
    points: [
      'Built and deployed a Django e-commerce platform for Green Diary Farm with MS SQL integration and PhonePe payments.',
      'Developed an admin dashboard for invoicing, order management, inventory tracking, and reporting.',
    ],
  },
];

export const education = [
  {
    degree: 'B.Tech — Electronics and Communication Engineering',
    institution: 'University Institute of Technology, RGPV',
    period: 'Jul 2019 — Jul 2023',
  },
  {
    degree: 'Higher Secondary School',
    institution: 'Fr. Angel Co-ed Sr. Sec. School',
    period: 'Apr 2018 — Apr 2019',
  },
  {
    degree: 'High School',
    institution: 'Fr. Angel Co-ed Sr. Sec. School',
    period: 'Apr 2016 — Apr 2017',
  },
];
