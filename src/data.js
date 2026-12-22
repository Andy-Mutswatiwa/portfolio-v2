// Content from https://andy-mutswatiwa.github.io/Portfolio/ and Andy's LinkedIn profile (Nov 2026).
// Designs are HD exports from Andy's Canva; photos live in public/. The CV still loads from the old site.

const SITE = 'https://andy-mutswatiwa.github.io/Portfolio/';
export const asset = (path) => SITE + encodeURI(path);
const local = (path) => import.meta.env.BASE_URL + path;

export const person = {
  first: 'Andy',
  last: 'Mutswatiwa',
  role: 'Cloud Engineer Intern / Final-year CS student',
  intro:
    'Cloud Engineer Intern at Learnutec Technology Academy and final-year Computer Science student at Africa University, working with Microsoft Azure, Microsoft 365, Active Directory, Windows Server, networking and cybersecurity.',
  location: 'Harare, Zimbabwe',
  email: 'andy65471@icloud.com',
  supportEmail: 'andy65471@gmail.com',
  // Web3Forms access key: public by design, it only allows sending to the inbox it was made for.
  web3formsKey: '1c104c7c-bf75-4201-b36f-f1d170d6ad2c',
  phones: ['+263 713 667 911', '+263 777 866 987'],
  linkedin: 'https://www.linkedin.com/in/andy-mutswatiwa-189bb625b',
  cv: local('Andy-Mutswatiwa-CV.pdf'),
  photo: local('images/andy-cutout.webp'),
};

export const openTo = ['Cloud Engineer', 'Cloud Support Engineer', 'Microsoft System Administrator', 'Infrastructure Support Specialist'];

export const heroStats = [
  { value: '2nd', label: 'Fintechathon 2025' },
  { value: '3rd', label: 'INAT Techathon' },
  { value: '8', label: 'Certificates' },
];

export const explore = [
  { title: 'Autobiography', text: 'Here is a little about myself.', path: '/about', image: local('images/explore-about.webp') },
  { title: 'Achievements', text: 'A few things I have managed to achieve.', path: '/achievements', image: local('images/explore-achievements.webp') },
  { title: 'Collaborations', text: "It's not easy to do things alone, so collaborations are needed along the way.", path: '/collaborations', image: local('images/explore-collaborations.webp') },
  { title: 'Contact me', text: "Let's connect. See my details and find me on other platforms.", path: '/contact', image: local('images/explore-contact.webp') },
];

export const categories = ['All', 'Cloud', 'University', 'Hackathon'];

const activity = 'https://www.linkedin.com/in/andy-mutswatiwa-189bb625b/recent-activity/all/';

export const projects = [
  {
    title: 'Azure VM Deployment',
    tagline: 'Windows Server and Active Directory in the cloud',
    category: 'Cloud',
    team: 'Solo',
    role: 'Cloud Engineer Intern',
    outcome: 'Learnutec internship project',
    year: 2026,
    text: 'Deployed Azure virtual machines and built a Windows Server Active Directory environment: users, security groups and OUs, DNS and DHCP, domain-joined clients and Group Policy.',
    stack: 'Microsoft Azure, Windows Server, Active Directory, DNS, DHCP, GPO',
    scene: 'rail',
  },
  {
    title: 'Campus Compass',
    tagline: 'An autonomous campus navigation robot',
    category: 'University',
    team: 'Team of 8',
    role: 'Systems Integration Specialist',
    outcome: 'Capstone project',
    year: 2026,
    text: 'Our capstone at the College of Engineering & Applied Sciences: a digital kiosk paired with a mobile robot that guides students and visitors around campus, with autonomous navigation, obstacle detection and route guidance.',
    stack: 'Raspberry Pi 4, LiDAR, ROS 2, OpenCV, MQTT, Python',
    link: activity,
    linkLabel: 'See the post',
    image: local('images/campus-compass-logo.webp'),
    logo: true,
    scene: 'ember',
  },
  {
    title: 'Mental Compass',
    tagline: 'A gamified mental health platform for students',
    category: 'University',
    team: 'Team of 9',
    role: 'Business Analyst',
    outcome: '70%+ of surveyed students would use it',
    year: 2025,
    text: 'Gamified wellness challenges, mood tracking with AI-driven recommendations, real-life rewards, peer support and easy access to mental health resources. Built from January to June 2025.',
    stack: 'Next.js, Express.js, PostgreSQL, Drizzle ORM, Clerk, Tailwind CSS, Figma',
    link: 'https://www.linkedin.com/posts/andy-mutswatiwa-189bb625b_mentalhealth-edtech-studentwellbeing-activity-7331430605030604800-hUaZ',
    linkLabel: 'See the post',
    scene: 'violet',
    image: local('images/mental-compass.jpg'),
  },
  {
    title: 'Payce',
    tagline: 'The one-stop POS',
    category: 'Hackathon',
    team: 'Team of 3',
    outcome: '2nd place, ZB Bank Fintechathon',
    year: 2025,
    text: 'An app with a built-in point of sale and a supplier section, so business owners can log and track their inventory digitally.',
    link: 'https://www.linkedin.com/posts/andy-mutswatiwa-189bb625b_techathon-innovation-zbbank-activity-7316615530252029952-ggip',
    linkLabel: 'See the post',
    scene: 'neon',
    image: local('images/payce.jpg'),
  },
  {
    title: 'Rainwater Zeer',
    tagline: 'Access to fresh water for all',
    category: 'Hackathon',
    team: 'Team of 2',
    outcome: '3rd place, INAT Techathon',
    year: 2025,
    text: 'A rainwater zeer system to tackle water challenges in Zimbabwe, built for the 11th INAT ICAT under UN SDG 6, clean water and sanitation.',
    link: 'https://m.youtube.com/watch?v=ahrT-toE1MQ',
    linkLabel: 'Watch the video',
    scene: 'sea',
    image: local('images/rainwater-zeer.jpg'),
  },
];

export const awards = [
  { title: '2nd place, Fintechathon', event: 'Africa University x ZB Bank', year: 'Apr 2025' },
  { title: '3rd place, INAT Techathon', event: '11th ICAT, Rainwater Zeer', year: 'Jan 2025' },
  { title: '4th of 16 universities', event: 'ZUS Cluster 1 Games, tennis team captain', year: 'Apr 2026' },
  { title: "Dean's List student", event: 'Africa University', year: 'AU' },
  { title: 'GRASP Scholarship', event: 'Fall 2025', year: '2025' },
  { title: 'Straight A coursework', event: 'Information Security, Networks, Operating Systems, Architecture, AI', year: 'AU' },
];

export const achievementGroups = [
  {
    title: 'Academic',
    items: ["Dean's List student", 'GRASP Scholarship for Fall 2025', 'A grades in Information Security, Computer Networks, Operating Systems, Computer Architecture and Artificial Intelligence'],
  },
  {
    title: 'Projects',
    items: ['Campus Compass, an autonomous campus navigation robot (capstone, 2026)', 'Mental Compass, a gamified student mental health platform (2025)', 'Azure VM and Active Directory deployment (internship, 2026)'],
  },
  {
    title: 'Competitions',
    items: ['Africa University x ZB Bank Fintechathon, 2nd place (April 2025)', 'INAT Techathon, 3rd place (January 2025)', 'ZUS Cluster 1 Games tennis, 4th of 16 universities as team captain (April 2026)'],
  },
  {
    title: 'Leadership and community',
    items: [
      'Captain of the Africa University tennis team, the Baseline Warriors, in their first ZUS tournament',
      'SRC Coffee Shop assistant manager',
      'Social media manager for the SRC Coffee Shop and the Africa University Dance Club',
      'Member of the Africa University Dance Club leadership',
      'Student organising team for the Africa University Campus Takeover with ZB Financial Holdings',
      'Outreach at Mutare Farm Prison with the Africa University Adventist Students Association',
    ],
  },
];

export const certificates = [
  { name: 'Networking Basics', issuer: 'Cisco', date: 'Jun 2026' },
  { name: 'Social Media Visuals for Business using Canva', issuer: 'Coursera Project Network', date: 'Sep 2025' },
  { name: 'Create a Lead Generation Messenger Chatbot using Chatfuel', issuer: 'Coursera Project Network', date: 'Sep 2025' },
  { name: 'Cryptography Attacks in Network Security', issuer: 'MindLuster', date: 'Apr 2025' },
  { name: 'Certified Information Systems Auditor (CISA): Information Systems Operations', issuer: 'MindLuster', date: 'Mar 2025' },
  { name: 'Certified in Risk and Information Systems Control (CRISC)', issuer: 'MindLuster', date: 'Mar 2025' },
  { name: 'Introduction to Cybersecurity', issuer: 'Cisco', date: 'Mar 2025' },
  { name: 'Certified Professional: Food Safety (CP-FS)', issuer: 'Alison', date: 'Dec 2024' },
];

export const achievementLinks = [
  { label: 'Mental Compass', href: 'https://www.linkedin.com/posts/andy-mutswatiwa-189bb625b_mentalhealth-edtech-studentwellbeing-activity-7331430605030604800-hUaZ' },
  { label: 'LinkedIn posts', href: activity },
  { label: 'Certificates', href: 'https://www.linkedin.com/in/andy-mutswatiwa-189bb625b/details/certifications/' },
];

// Badges are drawn in CSS, so they stay sharp at any size.
export const tools = [
  { name: 'Canva', logo: local('images/logo-canva.svg'), text: 'My go-to tool for posters. It gives a flexible space to work in, and the results get even better with Photoshop.' },
  { name: 'CapCut', logo: local('images/logo-capcut.svg'), text: 'My most used video editor, with smooth transitions and good HD export settings.' },
  { name: 'Movavi', logo: local('images/logo-movavi.webp'), text: 'An underrated editor for more complex work. I use it for larger projects because it handles them with ease.' },
];

export const designGroups = ['All', 'SRC Coffee Shop', 'Clubs and campus', 'Campaigns', 'Business', 'Bridal'];

// HD Canva exports in public/designs. w/h are the file's pixel size, so the grid reserves space.
const design = (file, title, client, group, w = 1273, h = 1800) => ({ src: local(`designs/${file}.webp`), title, client, group, w, h });

export const designs = [
  design('lunch-date', 'Lunch Date', 'AU Dance Club', 'Clubs and campus'),
  design('coffee-one-dollar', '$1 Deals', 'SRC Coffee Shop', 'SRC Coffee Shop'),
  design('vote-andy', 'Andy for SUP Representative', 'My own campaign', 'Campaigns', 1080, 1080),
  design('open-access', 'Pioneering Open Access', 'AU Library', 'Clubs and campus', 1272, 1800),
  design('coffee-dollar-deals', 'Dollar Deals', 'SRC Coffee Shop', 'SRC Coffee Shop'),
  design('car-detailing', 'Car Detailing and Cleaning', 'DJCM Innovations', 'Business', 1272, 1800),
  design('coffee-menu-grunge', 'Chalkboard Menu', 'SRC Coffee Shop', 'SRC Coffee Shop'),
  design('vote-rumbidzai', 'Vote Rumbidzai Mushirivindi', 'SUP campaign', 'Campaigns', 1800, 1272),
  design('jon-cleaners', 'Jon Cleaners', 'Cleaning service', 'Business', 1272, 1800),
  design('coffee-grand-opening', 'Grand Opening', 'SRC Coffee Shop', 'SRC Coffee Shop'),
  design('open-access-what', 'What is Open Access?', 'AU Library', 'Clubs and campus', 1272, 1800),
  design('food-delivery', 'Food Delivery', 'SRC Coffee Shop', 'SRC Coffee Shop', 1012, 1800),
  design('jon-paints', 'Jon Paints', 'Painting service', 'Business', 1272, 1800),
  design('vote-our-future', 'Vote for Our Future', 'Election poster', 'Campaigns', 1272, 1800),
  design('coffee-menu-green', 'Coffee Shop Menu', 'SRC Coffee Shop', 'SRC Coffee Shop'),
  design('fix-it-services', 'Fix It Services', 'Mobile vehicle service', 'Business', 1272, 1800),
  design('delivery-3d', 'Delivery Order', 'SRC Coffee Shop', 'SRC Coffee Shop', 1080, 1080),
  design('bridal-today', "Tadiwa's Bridal Shower: Today", 'Bridal shower', 'Bridal', 1012, 1800),
  design('bridal-programme', "Tadiwa's Bridal Shower: Programme", 'Bridal shower', 'Bridal', 1200, 1800),
  design('countdown-10', 'Golden Hour countdown: 10 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-09', 'Golden Hour countdown: 9 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-08', 'Golden Hour countdown: 8 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-07', 'Golden Hour countdown: 7 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-06', 'Golden Hour countdown: 6 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-05', 'Golden Hour countdown: 5 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-04', 'Golden Hour countdown: 4 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-03', 'Golden Hour countdown: 3 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-02', 'Golden Hour countdown: 2 days to go', 'Before I Do', 'Bridal', 1012, 1800),
  design('countdown-01', 'Golden Hour countdown: 1 day to go', 'Before I Do', 'Bridal', 1012, 1800),
];

export const about = [
  'I am a final-year Computer Science student at Africa University and a Cloud Engineer Intern at Learnutec Technology Academy. Day to day I build and run Windows Server and Active Directory environments, deploy Azure virtual machines, and troubleshoot across Windows, networking and cloud.',
  'I started out as a detail-oriented front-end developer who loves building beautiful, responsive and user-friendly websites in HTML, CSS and JavaScript, and I code in Python. Information security and networking pulled me towards infrastructure, where I now focus.',
  'Outside of tech I captain the university tennis team, play chess, swim and train calisthenics. I also write as a freelancer for Bhuru Consultancy Media.',
];

export const facts = [
  { label: 'Now', value: 'Cloud Engineer Intern, Learnutec' },
  { label: 'Studying', value: 'BSc (Hons) Computer Science, 2023 - 2027' },
  { label: 'Based in', value: 'Harare, Zimbabwe' },
  { label: 'Focus', value: 'Azure, Microsoft 365, AD, networking' },
];

export const education = [
  {
    school: 'Africa University',
    logo: local('images/africa-university-logo.webp'),
    degree: 'Bachelor of Science Honours, Computer Science',
    years: 'Aug 2023 - Dec 2027',
    detail: 'A grades in Information Security, Computer Networks, Operating Systems, Computer Architecture and Artificial Intelligence. Also Software Engineering, Database Systems, and Systems Analysis & Design.',
    activities: 'Chess, tennis, swimming',
  },
  { school: 'Golden Springs Academy', degree: 'High school', years: '2020 - 2022' },
];

export const skills = [
  { group: 'Cloud and infrastructure', items: 'Microsoft Azure, Microsoft 365, Windows Server, Active Directory, Group Policy, DNS, DHCP' },
  { group: 'Networking and security', items: 'Networking, network security, IPv4, information security, cryptography, CISA and CRISC coursework' },
  { group: 'Support', items: 'Troubleshooting, technical support, IT hardware support, technical documentation' },
  { group: 'Development', items: 'Python, HTML, CSS, JavaScript, ROS 2, OpenCV' },
  { group: 'Design, media and writing', items: 'Canva, Photoshop, CapCut, Filmora, Movavi, research and writing' },
];

export const interests = ['Tennis (team captain)', 'Chess', 'Swimming', 'Calisthenics', 'Exploring nature'];

export const roles = [
  {
    tag: 'May 2026 - Now',
    title: 'Cloud Engineer Intern',
    place: 'Learnutec Technology Academy / Remote (London)',
    text: 'Build and administer Windows Server Active Directory environments, deploy Azure VMs, configure DNS, DHCP, Group Policy and NTFS permissions, and write deployment documentation.',
  },
  {
    tag: 'Oct 2025 - Now',
    title: 'Freelance Writer',
    place: 'Bhuru Consultancy Media / Remote',
    text: 'Research and writing for a media consultancy.',
  },
  {
    tag: 'Jan 2025 - Aug 2025',
    title: 'Assistant Manager, SRC Coffee Shop',
    place: 'Africa University / Mutare',
    text: 'Supervised daily operations and customer service, coordinated staff and schedules, and resolved operational issues.',
  },
  {
    tag: 'Media',
    title: 'Social Media Manager',
    place: 'AU Dance Club and SRC Coffee Shop',
    text: 'Designed posters in Canva and Photoshop and edited videos in CapCut, Filmora and Movavi.',
  },
  {
    tag: 'Jul 2021 - Aug 2022',
    title: 'Administrator',
    place: 'DJCM Innovations / Harare',
    text: 'Supported business administration and digital transformation, kept records, and helped adopt new technology.',
  },
];