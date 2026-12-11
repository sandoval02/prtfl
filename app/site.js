// Edit this file to make the site yours.
const github = 'sandoval02';

export const site = {
  url: 'https://gpscrypt.me',
  name: 'Geoff Sandoval',
  role: 'Software Developer · Aspiring Penetration Tester',
  tagline: 'I build fast, reliable software, and I learn to break it so I can make it secure.',
  email: 'hello@gpscrypt.me', // set up as a forwarding alias in Namecheap → Email Forwarding
  location: 'Philippines', // ← change if needed
  // SEO: shown in Google results (keep description ~150 chars).
  seoTitle: 'Geoff Sandoval | Software Developer & Aspiring Penetration Tester',
  seoDescription:
    'Geoff Sandoval is a software developer and aspiring penetration tester in the Philippines, building secure web and mobile apps with Next.js and Flutter.',
  // Google Search Console → "HTML tag" method: paste only the content="..." value here.
  googleVerification: '',
  github,
  socials: {
    GitHub: `https://github.com/${github}`,
  },

  // availability: '' hides the badge. resume: e.g. '/resume.pdf' (put the file in public/).
  availability: 'Open to internships & junior roles',
  resume: '',

  // Counted from the featured repos (Dec 2026).
  stats: [
    { value: 750, suffix: '+', label: 'Commits on featured projects' },
    { value: 480, suffix: '', label: 'API endpoints across projects' },
    { value: 6, suffix: '', label: 'Full-stack projects built' },
  ],

  mission:
    'I build software that feels effortless, then I try to break it. The best developers think like attackers.',

  pillars: [
    { title: 'Build', text: 'Full-stack web and mobile apps with React, Next.js, Flutter and Python APIs, fast and built to last.' },
    { title: 'Break', text: 'Ethical hacking in labs and CTFs: recon, exploitation, privilege escalation. Learning how systems fail.' },
    { title: 'Secure', text: 'Hashed credentials, rate limits, role guards and least privilege: security designed in, not bolted on.' },
  ],

  story: [
    { title: 'The Student', text: 'BS Information Technology. Weekly system-administration labs taught me how real systems run and how they break.' },
    { title: 'The Builder', text: 'Late nights turning ideas into shipped software: an emergency-response platform, a resort management system, a scholarship system, an artisan marketplace.' },
    { title: 'The Breaker', text: 'Now training as a penetration tester. Every system I build, I want to know exactly how it could fall.' },
  ],

  // Skills section, one card per category. Taken from the featured projects' real dependencies.
  skillGroups: [
    { name: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'Dart', 'SQL'] },
    { name: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'shadcn/ui', 'Three.js', 'GSAP', 'Redux Toolkit', 'MUI', 'Vite'] },
    { name: 'Mobile', items: ['Flutter', 'Firebase Cloud Messaging', 'Google ML Kit', 'Google Maps'] },
    { name: 'Backend', items: ['FastAPI', 'Flask', 'REST APIs', 'WebSockets', 'Socket.IO', 'Better Auth', 'Zod'] },
    { name: 'Databases', items: ['PostgreSQL', 'Supabase', 'Redis', 'Prisma', 'SQLAlchemy'] },
    { name: 'AI', items: ['Gemini API', 'Claude API', 'OpenAI API', 'Ollama'] },
    { name: 'Tools & DevOps', items: ['Git', 'Docker', 'pytest', 'Playwright', 'Render', 'Vercel', 'Linux', 'System Administration'] },
    { name: 'Security', items: ['Networking', 'Nmap', 'Burp Suite', 'OWASP Top 10', 'Wireshark', 'TryHackMe / HTB'] },
  ],

  // Featured projects. image: put a screenshot in public/projects/ and set its path (16:10, e.g. 1280×800); '' shows no image.
  // imageNote: optional caption on the image, e.g. for an anonymized client mockup.
  // links: '' hides the button (private repos would 404).
  projects: [
    {
      title: 'Tugon',
      kind: 'Mobile App + Admin Dashboard · Emergency response',
      year: '2026',
      role: 'Full-stack developer · team of 2 · ~66% of commits',
      summary:
        'Emergency-response platform for the municipality of Liliw. Citizens report incidents from the mobile app; staff dispatch and track responders live from a web command center, and AI helps triage reports.',
      image: '/projects/tugon.webp',
      metrics: [
        { value: '216', label: 'API endpoints' },
        { value: '58', label: 'Mobile screens' },
        { value: '70', label: 'Admin pages' },
        { value: '10', label: 'User roles' },
      ],
      stack: ['Flutter', 'Dart', 'FastAPI', 'Python', 'Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Three.js (React Three Fiber)', 'GSAP', 'Vite', 'PostgreSQL (Supabase)', 'Prisma', 'SQLAlchemy', 'Redis', 'Better Auth', 'Firebase Cloud Messaging', 'Google ML Kit', 'Gemini API', 'OpenAI API', 'Ollama', 'Leaflet / Google Maps', 'Recharts', 'Cloudinary', 'pytest', 'Render'],
      features: [
        'Citizens report incidents with photos and voice input',
        'Web command center: dispatch, live tracking, incidents and evacuation',
        'Separate officer portal for patrols, attendance and reports',
        'Live responder tracking on a map over WebSockets',
        'Mission dispatch with push notifications; GPS and face-match attendance',
        'AI report triage with descriptive and predictive analytics',
      ],
      techniques: [
        'Async FastAPI with a pooled, pre-warmed PostgreSQL connection',
        'Admin on Next.js with Prisma (34 models), TanStack Table and Recharts',
        'Redis rate limiting with an in-memory fallback',
        'TTL response cache that is invalidated on writes',
        'Multi-provider AI router with priority and cooldown fallback',
        '186 automated API tests with pytest',
      ],
      security: [
        'bcrypt password hashing',
        'JWT sessions with an active-account check on every request',
        'Role-based guard on 39 admin endpoints; admin routes split by role',
        'Session JWT kept in an httpOnly cookie, forwarded server-side',
        'Per-IP and per-account rate limits on login, signup and OTP',
        'Hashed, expiring email OTPs capped at 5 attempts',
      ],
      links: { live: 'https://www.tugon.live', code: '' },
    },
    {
      title: 'RW Resort',
      kind: 'Web App · Resort management system',
      year: '2026',
      role: 'Full-stack developer · solo build · private repo',
      summary:
        'Runs a pool and day-tour resort end to end: a public page where guests check sessions and price their visit, and a staff console for the front desk, cashier, store, inventory, housekeeping, attendance and payroll. Each person sees only the modules they are given.',
      slides: [
        { src: '/projects/rw/home.webp', label: 'Public page' },
        { src: '/projects/rw/price-panel.webp', label: 'Price your visit' },
        { src: '/projects/rw/prices.webp', label: 'Live sessions and rates' },
        { src: '/projects/rw/mobile.webp', label: 'Public page on phones' },
      ],
      metrics: [
        { value: '19', label: 'Staff modules' },
        { value: '28', label: 'Database tables' },
        { value: '62', label: 'Database functions' },
        { value: '6', label: 'Staff roles' },
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'PostgreSQL (Supabase)', 'Supabase Auth & Realtime', 'Cloudinary', 'Nodemailer (Gmail SMTP)', 'Barcode Detector / ZXing', 'Vercel Cron'],
      features: [
        'Public page with live swimming sessions, cottages and rooms by phase, and a price calculator',
        'Front desk board: walk-ins, reservations, check-in and check-out, unit moves and extensions',
        'Cashier and store shifts with partial payments, refunds, voids and an end-of-shift summary',
        'Scan-to-sell store and inventory with a USB scanner or any phone camera',
        'Attendance-based semi-monthly payroll with SSS, PhilHealth, Pag-IBIG, loans and emailed payslips',
        'Site editor, analytics, monitoring, receipt-QR guest ratings and a nightly email report',
      ],
      techniques: [
        'One rate engine prices entrances, time blocks, extra hours and add-ons onto one receipt',
        'Static public page, rebuilt on demand when staff change what guests see',
        'All-or-nothing save function that merges edits from two devices, with Realtime sync',
        'Pricing, payroll and email rendering covered by a self-check script',
        'Database snapshots before bulk deletes, with backup and restore scripts',
        'Runs as a browser-only demo when no backend is configured',
      ],
      security: [
        'Row Level Security: guests can read only the public page’s data',
        'Per-person module permissions; the database stamps who did what from the sign-in',
        'Append-only audit log written by the database itself',
        'Rate limits counted in the database for saves, logins, uploads and emails',
        'Rate-limited sign-in codes that give the same answer for every address',
        'Signed-in devices listed per person, with log out everywhere',
      ],
      links: { live: 'https://rnw-zeta.vercel.app', code: '' },
    },
    {
      title: 'Kuryentipid',
      kind: 'Web App · Hackathon · SDG 7 energy saving',
      year: '2026',
      role: 'Lead developer · team of 3 · top contributor, 29 of 43 commits',
      summary:
        'A fair energy-saving challenge for Philippine barangays. AI reads a photo of the Meralco bill and appliance stickers to show what each appliance really costs, Room check spots what was left on, and households compete on % saved against their own last year for sari-sari store vouchers.',
      slides: [
        { src: '/projects/kuryentipid/landing.webp', label: 'Home page' },
        { src: '/projects/kuryentipid/mobile-home.webp', label: 'Resident · costs, receipt and ranking' },
        { src: '/projects/kuryentipid/mobile-vouchers.webp', label: 'Voucher, store redemption and dark mode' },
      ],
      metrics: [
        { value: '29 / 43', label: 'My commits' },
        { value: '41.9k', label: 'Lines I added' },
        { value: '3', label: 'User roles' },
        { value: '15', label: 'Database migrations' },
      ],
      stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Supabase (Postgres, Auth, Storage)', 'Gemini API', 'Claude API', 'Zod 4', 'Google Sign-In', 'Playwright', 'Vercel'],
      features: [
        'Photo of the Meralco bill: AI reads kWh, amount due and the 12-month usage chart, all editable',
        'Appliance stickers give watts; an itemized receipt in pesos adds up to the real bill',
        'Room check: the phone camera spots what was left on, prices it per hour and reads it aloud in Taglish',
        'Fair barangay ranking by % saved against your own same month last year',
        'Single-use QR vouchers redeemed at partner sari-sari stores, with store payouts tracked',
        'Admin review of flagged bills, store approvals and a monthly voucher budget',
      ],
      techniques: [
        'AI fallback chain: six Gemini models, then Claude, then admin-added providers, then manual entry',
        'One Zod schema validates AI output, browser forms and server input',
        'Receipt scaled to the billed kWh, with an honest Unaccounted line',
        'Pure, unit-tested scoring: baseline, 30% cap, low-usage floor and plausibility checks',
        'Server Components and Server Actions; plain-SQL migrations',
        'End-to-end tests with Playwright driving Microsoft Edge',
      ],
      security: [
        'Row Level Security plus server-side role checks on every page and action',
        'Vouchers redeemed by one atomic UPDATE, so a code can’t be used twice',
        'Google sign-in verified on the server; admin sign-up needs a constant-time-compared code',
        'Stored AI keys encrypted with AES-256-GCM, only the last 4 characters shown',
        'Bill photos in a private bucket behind short-lived signed URLs; Room check photos never stored',
        'AI calls capped at 20 per user per hour; consent recorded under the Data Privacy Act (RA 10173)',
      ],
      links: { live: 'https://kabuteam.vercel.app', code: 'https://github.com/sandoval02/kabuteam' },
    },
    {
      title: 'Applischo',
      kind: 'Web App · Scholarship management',
      year: '2025',
      role: 'Full-stack developer · solo project',
      summary:
        'A scholarship management system I designed and built end to end: applications, online exams, evaluation, approval and payouts in one place. A rule-based scorer explains every recommendation, and staff make the final decision.',
      image: '/projects/applischo.webp',
      metrics: [
        { value: '155', label: 'API endpoints' },
        { value: '34', label: 'Database tables' },
        { value: '5', label: 'User roles' },
      ],
      stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'PostgreSQL (Supabase)', 'Supabase Storage', 'Resend', 'MediaPipe', 'Vercel'],
      features: [
        'Applicants build a profile and see rule-by-rule eligibility',
        'Online exams with a timer, anti-cheat flags and a camera check',
        'Weighted, explainable scoring that staff can adjust with a reason',
        'Authority approves, returns or rejects, with bulk approval',
        'Renewals, payout batches and claim tracking for scholars',
      ],
      techniques: [
        'Eligibility rules stored as data and run by one pure rule engine',
        'Weighted scoring with anomaly flags and plain-language reasons',
        'Application workflow defined in a single transition table',
        'Fuzzy duplicate detection using a Dice similarity score',
        'Server-owned exam clock with a disconnect policy',
      ],
      security: [
        'bcrypt password hashing',
        'Signed httpOnly session cookie, rechecked against the database per request',
        'Role-based access in middleware and on API routes',
        'OTPs stored as keyed hashes, 10-minute expiry, 5 tries',
        'Parameterized SQL, Row Level Security, AES-256-GCM for stored API keys',
      ],
      links: { live: '', code: '' },
    },
    {
      title: 'Eterna',
      kind: 'E-commerce · Web + mobile app · 3rd-year project',
      year: '2025',
      role: 'Full-stack developer · solo build',
      summary:
        'Marketplace for local artisans with separate buyer, seller, rider and admin portals. Includes checkout, a commission wallet, live chat and an AI shopping assistant.',
      // Carousel of screenshots (16:10). Shown instead of a single image.
      slides: [
        { src: '/projects/eterna/pub-home.webp', label: 'Home page' },
        { src: '/projects/eterna/pub-shop.webp', label: 'Shop with filters' },
        { src: '/projects/eterna/pub-detail.webp', label: 'Product details' },
        { src: '/projects/eterna/mobile-shop.webp', label: 'Mobile app · shop and cart' },
        { src: '/projects/eterna/buyer-orders.webp', label: 'Buyer · my orders' },
      ],
      metrics: [
        { value: '109', label: 'API endpoints' },
        { value: '33', label: 'Pages' },
        { value: '4', label: 'User roles' },
      ],
      stack: ['React 19', 'TypeScript', 'Redux Toolkit', 'Tailwind CSS 4', 'MUI', 'Flask', 'PostgreSQL', 'Socket.IO', 'Cloudinary', 'PayPal', 'Flutter', 'Dart', 'Riverpod', 'Docker'],
      features: [
        'Flutter mobile app for buyers and riders, sharing the same API',
        'Buyers browse products, check out and track orders',
        'Seller portal for products, orders and analytics',
        'Rider portal for deliveries, with order QR codes from checkout',
        'Real-time chat between buyers, sellers and riders',
        'AI shopping assistant that answers from the live product catalog',
      ],
      techniques: [
        'Feature-based modules on both the React app and the Flask API',
        'Access and refresh tokens signed with separate secrets',
        'Wallet ledger with a configurable commission on each order',
        'Socket.IO rooms for real-time messaging',
        'Admin approval workflow for new users, sellers and riders',
      ],
      security: [
        'bcrypt password hashing',
        'Parameterized SQL queries throughout',
        'Role guards for buyer, seller, rider and admin API routes',
        'Email OTP verification with a 5-minute expiry',
        'Secrets and API keys read from environment variables',
      ],
      links: { live: '', code: '' },
    },
    {
      title: 'System Administration Portfolio',
      kind: 'System Administration · ITEP 414',
      year: '2026',
      role: 'Coursework · solo',
      summary:
        'A semester-long lab portfolio: planning the enterprise infrastructure of a 20-person startup, then deploying, networking and securing Ubuntu and Windows servers, with every step documented.',
      image: '',
      metrics: [
        { value: '20', label: 'Employees planned for' },
        { value: '2', label: 'Server OSes deployed' },
        { value: '3-2-1', label: 'Backup strategy' },
      ],
      stack: ['Ubuntu Server 22.04 LTS', 'Windows Server', 'OpenSSH', 'DHCP', 'Virtual machines', 'Microsoft Defender', 'draw.io', 'Linux CLI'],
      features: [
        'Enterprise infrastructure plan for QWERTY Solution Inc. (20 staff, 4 departments)',
        'Network topology: ISP → firewall → router → core switch → department LANs',
        'Ubuntu Server and Windows Server VMs installed and configured',
        'OpenSSH remote access and DHCP networking, verified end to end',
        'BIOS vs UEFI research and a Linux boot sequence flowchart',
      ],
      techniques: [
        'Requirements-driven planning per department and headcount',
        'VLAN segmentation and redundancy design: SLA fiber, LTE failover, RAID',
        'Manual disk partitioning and CLI package management',
        'Professional technical writing: installation guide and manual',
      ],
      security: [
        'Perimeter firewall plus VLAN isolation between departments',
        'Least privilege, regular patching, MFA and a password manager (NIST SP 800-63B)',
        '3-2-1 backups following CISA guidance',
        'Remote administration over encrypted SSH; servers patched right after install',
      ],
      links: { live: '', code: 'https://github.com/sandoval02/BSIT-SystemAdministration-Portfolio' },
    },
  ],
};
