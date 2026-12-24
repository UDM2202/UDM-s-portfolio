// Single source for the CV. Edit here, then run: npm install && npm run build
module.exports = {
  name: "Daniel Miracle Ulokaji",
  title: "Full-Stack Software Engineer (React, TypeScript, Node.js, Python)",
  contact: [
    ["Nigeria, open to remote"], ["ulokajidaniel@gmail.com", "mailto:ulokajidaniel@gmail.com"], ["+234 807 124 5348", "tel:+2348071245348"],
    ["udm-s-portfolio.vercel.app", "https://udm-s-portfolio.vercel.app"], ["github.com/UDM2202", "https://github.com/UDM2202"], ["linkedin.com/in/ulokaji-daniel-412546233", "https://www.linkedin.com/in/ulokaji-daniel-412546233"]
  ],
  summary: "Full-stack software engineer with a frontend specialism in React and TypeScript, shipping production web applications from user interface to REST API, real-time backend and cloud deployment. Built a real-money multiplayer game on Solana mainnet, lead a Eurocode structural design platform with Python calculation engines, and develop multi-role portals for a US freight platform. First Class engineering graduate who tests software the way engineers check structures: against independent calculations and deliberate attack.",
  skills: [
    ["Languages", "TypeScript, JavaScript (ES6+), Python, SQL, HTML5, CSS3"],
    ["Frontend", "React 19, Redux Toolkit, TanStack Query, React Router, React Hook Form, Tailwind CSS, Vite, Framer Motion, Google Maps API, responsive design"],
    ["Backend", "Node.js, Express, WebSockets, FastAPI, Pydantic, Django REST Framework, REST API design, JWT authentication, role-based access control (RBAC)"],
    ["Data and cloud", "PostgreSQL, Supabase, row-level security, Vercel, Render, Linux server administration, Git, GitHub, pull requests"],
    ["Security and testing", "Application security testing, threat-focused code review, rate limiting, input validation, replay and double-payment protection, end-to-end browser testing"],
    ["AI and Web3", "AI-assisted development (Claude Code), AI agent integration, Solana web3.js, SPL Token, wallet integration, Farcaster Mini Apps"]
  ],
  experience: [
    { role: "Head of Sphere Design Hub (formerly StructAI), Full-Stack Engineer", org: "Advanced Systems Global Technology (ASGT)", date: "Feb 2026 – Present", link: ["spheredesignhub.com", "https://www.spheredesignhub.com"],
      stack: "React, Vite, Tailwind CSS, Python, FastAPI, Pydantic, Django REST Framework, Plotly",
      points: [
        "Lead development of a SaaS platform for reinforced concrete design to Eurocode 2, covering slabs, beams, columns, foundations and staircases, from input form to step-by-step PDF calculation report.",
        "Built Python calculation engines behind a FastAPI service and checked their results against independent hand calculations and published worked examples.",
        "Corrected an unconservative deflection formula across several design engines, so members that should fail the check no longer pass.",
        "Developed Django REST APIs for organisations, projects, external collaborators and project-level permissions, moving user data from the browser to the server.",
        "Connected the AI Co-designer assistant to the calculation engine, so its designs come from verified engineering code rather than model output.",
        "Presented the engineering computation and file synchronisation systems at the product launch, University of Benin, December 2026."
      ] },
    { role: "Frontend Developer (Contract), Logicstar", org: "InfoData Pro Services", date: "Aug 2026 – Present", link: ["app.logicstarservices.com", "https://app.logicstarservices.com"],
      stack: "React 19, Redux Toolkit, TanStack Query, Tailwind CSS, Google Maps API, Django REST Framework",
      points: [
        "Build the broker, shipper and carrier portals of a freight brokerage platform in a multi-developer team, translating Figma designs into reusable React components.",
        "Built the broker agent portal, including carriers, shippers, commissions, user management, support, requests for quote (RFQ) and quotes.",
        "Replaced mock data with live REST API integrations across three portals in a 168-file refactor that removed about 8,500 net lines of code.",
        "Integrated long-running feature branches with main, resolving 119 merge conflicts in one release and 59 in another while preserving both teams' behaviour.",
        "Closed frontend security gaps: script execution through uploaded documents, open redirects after login, and personal data in console logs."
      ] },
    { role: "Full-Stack Web3 Developer (Freelance), NoxBingo", org: "", date: "Jun 2026 – Present", link: ["noxbingo.io", "https://www.noxbingo.io"],
      stack: "React 19, TypeScript, Node.js, Express, WebSockets, Supabase (PostgreSQL), Solana web3.js",
      points: [
        "Designed and built a real-money multiplayer bingo game, live on Solana mainnet and playable on the web and as a Farcaster Mini App.",
        "Engineered a server-authoritative game engine over WebSockets with cryptographically secure draws, reconnect and resume, and automatic host reassignment.",
        "Implemented on-chain payment verification, automated SPL token payouts and failover across multiple blockchain RPC providers.",
        "Ran an attack test suite against a local server, then fixed payment front-running, wallet swapping and room replay; the suite went from 12 failures to 36 of 36 passing.",
        "Secured player data with signed wallet challenges, database row-level security, login lockout, and per-connection rate limits."
      ] },
    { role: "Linux Systems Administrator", org: "InfoData Pro Services", date: "Aug 2026 – Present", points: ["Administer Linux web servers, VPS instances and company infrastructure."] }
  ],
  projects: [
    { name: "PrepJ, exam preparation app", date: "2026", link: ["prep-j-app.vercel.app", "https://prep-j-app.vercel.app"], stack: "React 19, React Router, Tailwind CSS, Canvas API",
      points: ["Built an 11-screen responsive React application for Nigerian students preparing for the JAMB university entrance exam, with practice questions, results, progress views and a study workspace.",
        "Created a drawing jotter, scientific calculator, notes, goals and to-do tools that save to the device through a shared local storage layer."] },
    { name: "CupFolio, AI portfolio agent", date: "2026", link: ["cupfolio-coral.vercel.app", "https://cupfolio-coral.vercel.app"], stack: "React, Three.js, Solidity, Hardhat, ethers.js",
      points: ["Built an AI agent dashboard with on-chain execution; placed 3rd in the X Layer x Uniswap V4 Hackathon."] }
  ],
  education: ["Bachelor of Engineering (B.Eng.), Civil Engineering, First Class Honours (4.56/5.0)", "University of Benin, Nigeria", "Oct 2019 – Apr 2025", "Best 500-level Civil Engineering student, 2024/2025. Thesis: artificial neural network and regression models for forecasting urban water demand (Python, scikit-learn)."],
  certs: ["Python for Data Science, AI and Development, Coursera, 2025", "Responsive Web Design, freeCodeCamp, 2022"]
};
