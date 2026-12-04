import ContactForm from './components/ContactForm';

import Image from 'next/image';
import MobileMenu from './components/MobileMenu';
import EmailLink from './components/EmailLink';

const projects = [
  {
    number: '01',
    category: 'CLOUD · CONTAINERS · RELEASE ENGINEERING',
    title: 'AWS Blue/Green Deployment Lab',
    description: 'A hands-on deployment environment using two EC2 instances, k3s, Kubernetes services and ingress routing. The lab explores controlled traffic switching, HTTPS and persistent database connectivity.',
    stack: ['AWS EC2', 'k3s', 'Kubernetes', 'Docker', 'Traefik', 'cert-manager', 'RDS PostgreSQL'],
    outcome: 'Demonstrates Kubernetes operations, ingress, TLS automation and cloud database connectivity.',
    href: 'https://github.com/Uchendu130617/bluegreen-app',
    linkLabel: 'View on GitHub'
  },
  {
    number: '02',
    category: 'AZURE · CONTAINERS · INFRASTRUCTURE AS CODE',
    title: 'Containerized DevOps Deployment on Azure',
    description: 'Provisioned cloud infrastructure with Terraform, packaged an application in Docker containers and used GitHub Actions to automate the deployment workflow on Azure.',
    stack: ['Microsoft Azure', 'Terraform', 'Docker', 'GitHub Actions', 'Linux'],
    outcome: 'Demonstrates infrastructure provisioning, containerization and automated application delivery.',
    href: 'https://medium.com/@ucheeke75/production-grade-containerized-devops-deployment-on-azure-with-docker-terraform-github-actions-669492713a76',
    linkLabel: 'Read case study'
  },
  {
    number: '03',
    category: 'AZURE · VIRTUAL MACHINES · CI/CD',
    title: 'Azure VM Web Application Deployment',
    description: 'Deployed a web application to an Azure virtual machine, configured a GitHub Actions CI/CD workflow and mapped a custom domain to the application.',
    stack: ['Azure Virtual Machines', 'Linux', 'Git', 'GitHub Actions', 'SSH', 'DNS'],
    outcome: 'Demonstrates cloud VM administration, automated deployment and custom-domain configuration.',
    href: 'https://medium.com/@ucheeke75/end-to-end-azure-vm-web-application-deployment-with-ci-cd-pipeline-and-custom-domain-mapping-da2f9a7286ca',
    linkLabel: 'Read case study'
  },
  {
    number: '04',
    category: 'AWS · LINUX · WEB SERVER · DATABASE',
    title: 'AWS LEMP Stack: From Zero to Production',
    description: 'Built a LEMP environment on an AWS EC2 Ubuntu server, configured NGINX and PHP-FPM, connected a PHP application to MySQL, deployed the Elearning-php repository, and secured the custom domain with Let’s Encrypt SSL.',
    stack: ['AWS EC2', 'Ubuntu', 'NGINX', 'MySQL', 'PHP-FPM', 'Git', 'Certbot', 'Let’s Encrypt', 'UFW'],
    outcome: 'Demonstrates Linux server administration, PHP/MySQL integration, web deployment, DNS, HTTPS and infrastructure troubleshooting.',
    href: 'https://medium.com/@ucheeke75/lemp-stack-from-zero-to-production-bd60cc5ad856',
    linkLabel: 'Read case study',
    secondaryHref: 'https://github.com/Uchendu130617/Elearning-php',
    secondaryLabel: 'Application repository'
  },
  {
    number: '05',
    category: 'AWS · APPLICATION DEPLOYMENT · CI/CD',
    title: 'AWS Elastic Beanstalk Deployment',
    description: 'A PHP application deployment exercise using Elastic Beanstalk, environment configuration, an Application Load Balancer and AWS Certificate Manager for managed TLS.',
    stack: ['AWS Elastic Beanstalk', 'Amazon Linux', 'ACM', 'Application Load Balancer', 'GitHub Actions', 'OIDC'],
    outcome: 'Demonstrates managed application deployment and keyless GitHub Actions authentication to AWS.',
    href: 'https://github.com/Uchendu130617',
    linkLabel: 'View GitHub profile'
  },
  {
    number: '06',
    category: 'CONTAINERS · AUTOMATION · REGISTRY',
    title: 'Container Build & Delivery Pipeline',
    description: 'A GitHub Actions workflow that builds a container image, publishes versioned images to GitHub Container Registry and supports deployment into a Kubernetes environment.',
    stack: ['GitHub Actions', 'Docker', 'GHCR', 'Kubernetes', 'Git'],
    outcome: 'Demonstrates repeatable image builds, registry publishing and a source-controlled delivery workflow.',
    href: 'https://github.com/Uchendu130617/bluegreen-app',
    linkLabel: 'View on GitHub'
  },
  // {
  //   number: '07',
  //   category: 'DATABASES · CLOUD NETWORKING · SECURITY',
  //   title: 'Kubernetes & PostgreSQL on AWS RDS',
  //   description: 'Connected a Kubernetes-hosted application environment to a private Amazon RDS PostgreSQL database, using Kubernetes Secrets for application credentials and validating network connectivity.',
  //   stack: ['Amazon RDS', 'PostgreSQL', 'Kubernetes Secrets', 'VPC Networking', 'TLS'],
  //   outcome: 'Demonstrates private database connectivity, credential injection and practical SQL validation.',
  //   href: 'https://github.com/Uchendu130617/bluegreen-app',
  //   linkLabel: 'View on GitHub'
  // }
  {
    number: '07',
    category: 'DATABASES · CLOUD NETWORKING · SECURITY',
    title: 'Kubernetes & PostgreSQL on AWS RDS',
    description: 'Connected a Kubernetes-hosted application environment to a private Amazon RDS PostgreSQL database, using Kubernetes Secrets for application credentials and validating network connectivity.',
    stack: ['Amazon RDS', 'PostgreSQL', 'Kubernetes Secrets', 'VPC Networking', 'TLS'],
    outcome: 'Demonstrates private database connectivity, credential injection and practical SQL validation.',
    href: 'https://github.com/Uchendu130617/bluegreen-app',
    linkLabel: 'View on GitHub'
  },
  {
    number: '08',
    category: 'AWS · LINUX · MONITORING · OBSERVABILITY',
    title: 'Infrastructure Monitoring with Prometheus and Grafana',
    description: 'Implemented an AWS EC2-based monitoring environment on Ubuntu 24.04 to observe a Node.js application and Linux server performance. Instrumented application metrics with prom-client, configured Node Exporter to expose system metrics, and used Prometheus to scrape and store metrics for visualization in Grafana dashboards.',
    stack: ['AWS EC2', 'Ubuntu 24.04', 'Prometheus', 'Grafana', 'Node Exporter', 'Node.js', 'Express', 'prom-client'],
    outcome: 'Demonstrates application instrumentation, infrastructure metrics collection, PromQL queries and real-time performance visualization.',
    href: 'https://medium.com/@ucheeke75/monitoring-with-prometheus-and-grafana-74e778f5f11f',
    linkLabel: 'Read case study'
  }
];


const technicalArticles = [
  {
    title: 'Understanding Modern Technology Stacks: From LAMP to MERN and Beyond',
    description: 'An educational guide exploring how different application stacks fit into modern web infrastructure, from traditional server-side stacks to JavaScript-based application architectures.',
    href: 'https://medium.com/@ucheeke75/understanding-modern-technology-stacks-how-different-application-stacks-from-lamp-to-mern-and-3afd7825f26c',
    label: 'Read technical article'
  }
];

const skills = [
  { group: 'CLOUD PLATFORMS', items: ['Amazon Web Services', 'Microsoft Azure'] },
  { group: 'CONTAINERS & ORCHESTRATION', items: ['Docker', 'Docker Compose', 'Kubernetes', 'k3s'] },
  { group: 'CI/CD & VERSION CONTROL', items: ['Git', 'GitHub', 'GitHub Actions', 'GitHub Container Registry'] },
  { group: 'OPERATING SYSTEMS & WEB', items: ['Linux / Ubuntu', 'Bash', 'Nginx', 'SSH'] },
  { group: 'NETWORKING & SECURITY', items: ['DNS', 'TCP/IP', 'HTTP/HTTPS', 'TLS certificates', 'IAM / OIDC'] },
  { group: 'DATABASES & OBSERVABILITY', items: ['PostgreSQL', 'Amazon RDS', 'SQL', 'Monitoring fundamentals'] }
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Reukal home"><span className="brand-mark">R</span><span>REUKAL<span className="brand-dot">.</span></span></a>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <MobileMenu />
        <a className="header-cta" href="#contact">Let&apos;s talk <span>↗</span></a>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> CLOUD & DEVOPS ENGINEER <span className="eyebrow-line" /></div>
          <h1>Building what<br />keeps the <span>cloud</span><br />moving.</h1>
          <p className="hero-lede">I&apos;m Uchendu Kalu. I build, deploy and operate cloud infrastructure with a focus on automation, reliable delivery and practical problem-solving.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span>↗</span></a><a className="button button-quiet" href="#contact">Get in touch</a></div>
          <div className="hero-location"><span className="location-pin">⌖</span> ABUJA, NIGERIA <span className="location-divider">/</span> OPEN TO REMOTE OPPORTUNITIES</div>
        </div>
        <div className="hero-photo" style={{ position: 'relative' }}>
          <Image
            src="/uchendu-kalu-hero.png"
            alt="Uchendu Kalu seated in his Reukatech cloud and DevOps workspace"
            fill
            priority
            sizes="(max-width: 850px) 100vw, 50vw"
            className="hero-portrait"
          />
          <div className="hero-photo-caption">
            <span className="status-dot" /> CLOUD · AUTOMATION · DEVOPS
          </div>
        </div>
        <div className="hero-index"><span>01 — 04</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="ticker" aria-label="Technical focus"><div className="ticker-track"> <span>AWS</span><b>✳</b><span>KUBERNETES</span><b>✳</b><span>DOCKER</span><b>✳</b><span>CI / CD</span><b>✳</b><span>LINUX</span><b>✳</b><span>INFRASTRUCTURE AS CODE</span><b>✳</b><span>AWS</span><b>✳</b><span>KUBERNETES</span><b>✳</b><span>DOCKER</span><b>✳</b></div></section>

      <section className="section-wrap about-section" id="about">
        <div className="section-label"><span>01</span> / ABOUT ME</div>
        <div className="about-grid"><h2>Engineering reliable<br /><span>digital foundations.</span></h2><div className="about-text"><p>I&apos;m a cloud and DevOps practitioner focused on the systems behind modern applications: infrastructure, deployment workflows, containers, networking and cloud services.</p><p>My learning is grounded in hands-on projects. I enjoy taking a system from initial setup through deployment, troubleshooting and documentation, while continuously improving the way it is delivered and operated.</p><p className="about-note">My approach: stay curious, automate repeatable work, document what matters and make systems easier to operate.</p><a className="text-link" href="https://github.com/Uchendu130617" target="_blank" rel="noreferrer">Explore my GitHub <span>↗</span></a></div></div>
      </section>

      <section className="skills-section" id="skills"><div className="section-wrap"><div className="section-label"><span>02</span> / TECHNICAL TOOLKIT</div><div className="section-heading-row"><h2>Tools I work<br /><span>with.</span></h2><p>A practical toolkit built through labs, deployments and continuous learning. Skills reflect hands-on exposure, not a claim of mastery in every area.</p></div><div className="skills-grid">{skills.map((skill) => <article className="skill-card" key={skill.group}><div className="skill-card-top"><span className="skill-glyph">⌘</span><span>TOOLKIT / {String(skills.indexOf(skill)+1).padStart(2,'0')}</span></div><h3>{skill.group}</h3><div className="skill-tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></div></section>

      <section className="section-wrap projects-section" id="projects"><div className="section-label"><span>03</span> / SELECTED WORK</div><div className="section-heading-row"><h2>Built, tested<br /><span>and documented.</span></h2><p>Practical engineering work that shows how I approach cloud infrastructure, deployment automation and operations.</p></div><div className="projects-list">{projects.map(project => <article className="project-card" key={project.number}><div className="project-number">{project.number}</div><div className="project-content"><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.description}</p><div className="project-stack">{project.stack.map(item => <span key={item}>{item}</span>)}</div><div className="project-outcome"><span>PROJECT FOCUS</span>{project.outcome}</div><a className="text-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel} <span>↗</span></a>{project.secondaryHref && <a className="text-link project-secondary-link" href={project.secondaryHref} target="_blank" rel="noreferrer">{project.secondaryLabel} <span>↗</span></a>}</div><div className="project-visual"><div className="visual-grid"/><div className="visual-node node-a">SOURCE<br /><b>GIT</b></div><div className="visual-node node-b">BUILD<br /><b>PIPELINE</b></div><div className="visual-node node-c">DEPLOY<br /><b>CLOUD</b></div><div className="visual-line line-a"/><div className="visual-line line-b"/><div className="visual-orbit">{project.number}</div><div className="visual-caption">ENGINEERING / CASE STUDY</div></div></article>)}</div><p className="project-disclaimer">These entries represent hands-on implementation and learning projects. Case-study links open the corresponding technical documentation; repository links are included where available.</p><div className="technical-articles"><div className="article-heading"><span className="project-category">TECHNICAL WRITING</span><h3>Notes on the technology behind modern applications.</h3></div>{technicalArticles.map(article => <article className="article-card" key={article.title}><div><h4>{article.title}</h4><p>{article.description}</p></div><a className="text-link" href={article.href} target="_blank" rel="noreferrer">{article.label} <span>↗</span></a></article>)}</div></section>

      <section className="statement-section"><div className="section-wrap statement-inner"><span className="statement-mark">“</span><p>Good infrastructure should make delivering great software <span>more predictable, secure and repeatable.</span></p><div className="statement-signature">UCHENDU KALU <span>— CLOUD & DEVOPS ENGINEER</span></div></div></section>

      {/* <section className="section-wrap contact-section" id="contact"><div className="section-label"><span>04</span> / GET IN TOUCH</div><div className="contact-grid"><div><h2>Let&apos;s build<br /><span>something solid.</span></h2><p>I&apos;m open to conversations about remote opportunities, cloud infrastructure, DevOps projects and collaboration.</p></div><div className="contact-panel"><span className="contact-kicker">HAVE A PROJECT OR OPPORTUNITY?</span><EmailLink className="contact-email">ucheeke75@gmail.com <span>↗</span></EmailLink><div className="contact-links"><a href="https://www.linkedin.com/in/uchendu-kalu-51a93735a/" target="_blank" rel="noreferrer">LINKEDIN ↗</a><a href="https://github.com/Uchendu130617" target="_blank" rel="noreferrer">GITHUB ↗</a></div></div></div></section> */}


<section className="section-wrap contact-section" id="contact">
  <div className="section-label">
    <span>04</span> / GET IN TOUCH
  </div>

  <div className="contact-grid">
    <div>
      {/* <h2>Let's build<br /><span>something solid.</span></h2> */}
      <h2>Let&apos;s build<br /><span>something solid.</span></h2>
      <p>
        {/* I'm open to conversations about remote opportunities, */}
        I&apos;m open to conversations about remote opportunities,
        cloud infrastructure, DevOps projects and collaboration.
        Send me a message or connect through your preferred platform.
      </p>
    </div>

    <div className="contact-panel">
      <span className="contact-kicker">HAVE A PROJECT OR OPPORTUNITY?</span>

      <ContactForm />

      <EmailLink className="contact-email">
        ucheeke75@gmail.com <span>↗</span>
      </EmailLink>

      <div className="contact-links">
        <a
          href="https://wa.me/2349079399993?text=Hello%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20professional%20opportunity."
          target="_blank"
          rel="noreferrer"
        >
          WHATSAPP ↗
        </a>

        <a
          href="https://www.linkedin.com/in/uchendu-kalu-51a93735a/"
          target="_blank"
          rel="noreferrer"
        >
          LINKEDIN ↗
        </a>

        <a
          href="https://github.com/Uchendu130617"
          target="_blank"
          rel="noreferrer"
        >
          GITHUB ↗
        </a>
      </div>
    </div>
  </div>
</section>


      <footer className="site-footer"><a className="brand" href="#home"><span className="brand-mark">R</span><span>REUKAL<span className="brand-dot">.</span></span></a><span>© {new Date().getFullYear()} UCHENDU KALU. BUILT WITH PURPOSE.</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
