import {
  FiBox, FiCpu, FiDatabase, FiKey, FiLayers, FiMail, FiServer, FiTool,
} from 'react-icons/fi';
import * as Si from 'react-icons/si';

const technologyIcons = {
  'JavaScript (ES6+)': Si.SiJavascript,
  Python: Si.SiPython,
  PHP: Si.SiPhp,
  'C++': Si.SiCplusplus,
  'React.js': Si.SiReact,
  'Next.js': Si.SiNextdotjs,
  TypeScript: Si.SiTypescript,
  'Redux Toolkit': Si.SiRedux,
  'Three.js': Si.SiThreedotjs,
  'React Three Fiber': Si.SiThreedotjs,
  GSAP: Si.SiGreensock,
  jQuery: Si.SiJquery,
  'Tailwind CSS': Si.SiTailwindcss,
  'Node.js': Si.SiNodedotjs,
  'Express.js': Si.SiExpress,
  Pug: Si.SiPug,
  EJS: Si.SiEjs,
  Django: Si.SiDjango,
  FastAPI: Si.SiFastapi,
  Drupal: Si.SiDrupal,
  MongoDB: Si.SiMongodb,
  PostgreSQL: Si.SiPostgresql,
  MySQL: Si.SiMysql,
  DynamoDB: Si.SiAmazondynamodb,
  Redis: Si.SiRedis,
  Docker: Si.SiDocker,
  Git: Si.SiGit,
  GitHub: Si.SiGithub,
  Postman: Si.SiPostman,
  'Jupyter Notebook': Si.SiJupyter,
  'Meta Ads': Si.SiMeta,
  'Google Ads': Si.SiGoogleads,
  'LinkedIn Ads': Si.SiLinkedin,
  HubSpot: Si.SiHubspot,
  Mailchimp: Si.SiMailchimp,
  Webflow: Si.SiWebflow,
  Stripe: Si.SiStripe,
  'Stripe Checkout': Si.SiStripe,
  Razorpay: Si.SiRazorpay,
  'Razorpay Subscriptions': Si.SiRazorpay,
  PhonePe: Si.SiPhonepe,
  'PhonePe Payments': Si.SiPhonepe,
  'AWS EC2': Si.SiAmazonec2,
  'AWS ECS': Si.SiAmazonecs,
  'AWS S3': Si.SiAmazons3,
  'AWS Lambda': Si.SiAwslambda,
  'AWS SNS': Si.SiAmazonsimpleemailservice,
  'AWS CloudWatch': Si.SiAmazoncloudwatch,
  Klaviyo: FiMail,
  'MS SQL': FiDatabase,
  BullMQ: FiLayers,
  'REST APIs': FiServer,
  'OAuth 2.0': FiKey,
  'Agentic RAG': FiCpu,
  'LLM Tool Calling': FiCpu,
  'Multi-Agent Systems': FiCpu,
  'Agentic AI': FiCpu,
  MCP: FiCpu,
  'Tool calling': FiTool,
  'Gemini API': FiCpu,
  Sequelize: FiDatabase,
};

function TechnologyBadge({ name }) {
  const Icon = technologyIcons[name] || FiBox;

  return (
    <span className="technology-badge">
      <Icon aria-hidden="true" />
      {name}
    </span>
  );
}

export default TechnologyBadge;
