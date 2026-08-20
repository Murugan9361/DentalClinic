const courses = [
    {
        id: 'full-stack-development',
        title: 'Full Stack Development',
        shortTitle: 'FSD',
        icon: '💻',
        duration: '6 Months',
        fee: '₹35,000',
        level: 'Beginner to Advanced',
        badge: 'Most Popular',
        badgeColor: '#F97316',
        description:
            'Master the complete web development stack — from pixel-perfect frontends to scalable backends and cloud deployment.',
        skills: [
            'HTML5, CSS3, Flexbox, Grid',
            'JavaScript (ES6+), TypeScript',
            'React.js, Redux Toolkit',
            'Node.js, Express.js',
            'MongoDB, MySQL, PostgreSQL',
            'REST APIs & GraphQL',
            'Docker & AWS Basics',
            'Git, GitHub, CI/CD',
        ],
        modules: [
            {
                title: 'Module 1: Web Fundamentals',
                topics: ['HTML5 Semantics', 'CSS3 & Responsive Design', 'JavaScript ES6+ Mastery'],
            },
            {
                title: 'Module 2: React Ecosystem',
                topics: ['React Hooks & Context', 'Redux Toolkit', 'React Router & Testing'],
            },
            {
                title: 'Module 3: Backend with Node.js',
                topics: ['Node.js Core', 'Express.js & REST APIs', 'Authentication & JWT'],
            },
            {
                title: 'Module 4: Databases',
                topics: ['MongoDB & Mongoose', 'SQL & PostgreSQL', 'Database Design Patterns'],
            },
            {
                title: 'Module 5: DevOps & Deployment',
                topics: ['Docker Basics', 'AWS EC2 & S3', 'CI/CD with GitHub Actions'],
            },
            {
                title: 'Module 6: Capstone Project',
                topics: ['Full Stack SaaS App', 'Code Review & Refactoring', 'Portfolio Presentation'],
            },
        ],
        outcomes: [
            'Build production-ready full stack apps',
            'Deploy to cloud platforms (AWS/Vercel)',
            'Ace technical interviews',
            'Portfolio with 3+ real projects',
        ],
        jobs: ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'MERN Stack Engineer'],
    },
    {
        id: 'data-science',
        title: 'Data Science',
        shortTitle: 'DS',
        icon: '🔬',
        duration: '5 Months',
        fee: '₹32,000',
        level: 'Beginner to Advanced',
        badge: 'High Demand',
        badgeColor: '#7C3AED',
        description:
            'Transform raw data into actionable insights using Python, Machine Learning, and AI-driven analytics.',
        skills: [
            'Python (NumPy, Pandas, Matplotlib)',
            'Statistics & Probability',
            'Machine Learning (Scikit-learn)',
            'Deep Learning (TensorFlow/Keras)',
            'Natural Language Processing',
            'Computer Vision Basics',
            'SQL & Data Wrangling',
            'Power BI / Tableau',
        ],
        modules: [
            {
                title: 'Module 1: Python for Data Science',
                topics: ['Python Fundamentals', 'NumPy & Pandas', 'Data Visualization'],
            },
            {
                title: 'Module 2: Statistics & Math',
                topics: ['Descriptive Statistics', 'Probability Theory', 'Hypothesis Testing'],
            },
            {
                title: 'Module 3: Machine Learning',
                topics: ['Supervised Learning', 'Unsupervised Learning', 'Model Evaluation'],
            },
            {
                title: 'Module 4: Deep Learning & AI',
                topics: ['Neural Networks', 'CNN & RNN', 'Transfer Learning'],
            },
            {
                title: 'Module 5: NLP & Applications',
                topics: ['Text Preprocessing', 'Sentiment Analysis', 'Chatbot Development'],
            },
            {
                title: 'Module 6: Real-World Projects',
                topics: ['End-to-End ML Pipeline', 'Kaggle Competition', 'Industry Case Studies'],
            },
        ],
        outcomes: [
            'Build and deploy ML models',
            'Work with real-world datasets',
            'Create dashboards with BI tools',
            'Publish research-quality notebooks',
        ],
        jobs: ['Data Scientist', 'ML Engineer', 'AI Researcher', 'Data Analyst'],
    },
    {
        id: 'data-analytics',
        title: 'Data Analytics',
        shortTitle: 'DA',
        icon: '📊',
        duration: '4 Months',
        fee: '₹25,000',
        level: 'Beginner to Intermediate',
        badge: 'Fast Track',
        badgeColor: '#3B9AE1',
        description:
            'Unlock the power of data analysis with Excel, SQL, Python, Power BI, and storytelling skills that drive business decisions.',
        skills: [
            'Advanced Excel & Pivot Tables',
            'SQL & Database Querying',
            'Python (Pandas, Seaborn)',
            'Power BI (DAX, Reports)',
            'Tableau Desktop',
            'Data Storytelling',
            'Business Intelligence',
            'Google Analytics',
        ],
        modules: [
            {
                title: 'Module 1: Excel Mastery',
                topics: ['Advanced Formulas', 'Pivot Tables & Charts', 'Power Query'],
            },
            {
                title: 'Module 2: SQL for Analytics',
                topics: ['Advanced SQL Queries', 'Window Functions', 'Stored Procedures'],
            },
            {
                title: 'Module 3: Python Analytics',
                topics: ['Pandas Data Manipulation', 'Seaborn Visualizations', 'EDA Techniques'],
            },
            {
                title: 'Module 4: Power BI & Tableau',
                topics: ['DAX Measures', 'Interactive Dashboards', 'Published Reports'],
            },
            {
                title: 'Module 5: Business Intelligence',
                topics: ['KPI Design', 'Data Governance', 'Stakeholder Reporting'],
            },
        ],
        outcomes: [
            'Create professional BI dashboards',
            'Write advanced SQL queries',
            'Deliver data-driven presentations',
            'Land analytics roles in top firms',
        ],
        jobs: ['Data Analyst', 'Business Analyst', 'BI Developer', 'Reporting Analyst'],
    },
    {
        id: 'software-testing',
        title: 'Software Testing',
        shortTitle: 'QA',
        icon: '🧪',
        duration: '3 Months',
        fee: '₹20,000',
        level: 'Beginner to Intermediate',
        badge: 'Quick Placement',
        badgeColor: '#D6249F',
        description:
            'Become a certified QA engineer with manual testing, Selenium automation, API testing, and Agile methodologies.',
        skills: [
            'Manual Testing & SDLC/STLC',
            'Test Case Design Techniques',
            'Selenium WebDriver (Java)',
            'API Testing (Postman, REST Assured)',
            'Performance Testing (JMeter)',
            'JIRA & Test Management',
            'Agile & Scrum',
            'CI/CD Pipeline Testing',
        ],
        modules: [
            {
                title: 'Module 1: Testing Fundamentals',
                topics: ['SDLC & STLC', 'Test Case Writing', 'Defect Lifecycle'],
            },
            {
                title: 'Module 2: Manual Testing',
                topics: ['Functional Testing', 'Regression Testing', 'UAT & Exploratory'],
            },
            {
                title: 'Module 3: Selenium Automation',
                topics: ['WebDriver Architecture', 'Page Object Model', 'TestNG Framework'],
            },
            {
                title: 'Module 4: API & Performance',
                topics: ['REST API Testing', 'Postman Collections', 'JMeter Load Testing'],
            },
            {
                title: 'Module 5: Tools & Agile',
                topics: ['JIRA Project Tracking', 'Agile Ceremonies', 'CI/CD Integration'],
            },
        ],
        outcomes: [
            'Write comprehensive test suites',
            'Build Selenium automation frameworks',
            'Test APIs and microservices',
            'Work in Agile QA teams',
        ],
        jobs: ['QA Engineer', 'Test Analyst', 'Automation Tester', 'SDET'],
    },
];

export default courses;
