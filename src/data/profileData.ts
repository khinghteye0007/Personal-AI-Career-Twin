import {
  CareerProfile,
  SkillCategory,
  Project,
  ExperienceItem,
  InterviewScenario,
  TwinSettings,
  ChatMessage,
  DSAProblem,
  RoadmapMilestone,
  SkillGapItem,
  JobOpportunity,
  NavigationTab,
  ResumeData,
} from '../types';

export const initialProfile: CareerProfile = {
  name: 'Poovarasan M',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300',
  degree: 'B.E Computer Science and Engineering',
  careerGoal: 'Java Backend Developer',
  headline: 'Aspiring Java Backend Developer | Spring Boot & MySQL Specialist',
  role: 'Java Backend Developer / Software Engineer Trainee',
  seniority: 'Entry / Placement Ready',
  location: 'Tamil Nadu, India',
  status: 'Open to Opportunities',
  statusColor: '#10b981',
  summary: 'Computer Science Engineering student with a strong foundation in Java, Spring Boot, MySQL, and Data Structures & Algorithms. Passionate about architecting secure RESTful microservices, optimizing database queries, and building scalable backend systems. Proven project execution through HireHub Job Portal.',
  missionStatement: 'Building high-performance, fault-tolerant backend architectures and robust APIs using Java and Spring Boot that deliver seamless user experiences and solve real-world problems.',
  twinVersion: 'v2.4-JavaTwin',
  alignmentScore: 92.5,
  dsaSolvedCount: 280,
  projectsCompleted: 6,
  inquiriesHandled: 128,
  githubUrl: 'https://github.com/poovarasan',
  linkedinUrl: 'https://linkedin.com/in/poovarasan-dev',
  twitterUrl: 'https://twitter.com/poovarasan_dev',
  email: 'poovarasan.dev@example.com',
  phone: '+91 98765 43210',
  resumeDownloadUrl: '#resume-download',
  careerInterests: [
    'Java Backend Engineering',
    'Spring Boot Microservices',
    'Relational Database & Query Optimization',
    'RESTful API Architecture',
    'Distributed Systems & Cloud Deployments',
    'Low-Level System Design (LLD)',
  ],
  technicalSkillsList: [
    'Java',
    'Spring Boot',
    'MySQL',
    'DSA',
    'HTML',
    'CSS',
    'JavaScript',
  ],
  compensationExpectations: {
    baseSalary: '₹6,00,000 - ₹12,00,000 INR (Product / High-Growth Tech)',
    preferredRoles: ['Java Backend Developer', 'Junior Software Engineer', 'Associate Backend Engineer', 'Full Stack Java Developer'],
    workPreference: 'Hybrid',
    noticePeriod: 'Immediate / Available on Graduation',
    visaStatus: 'Indian Citizen',
  },
  education: {
    degree: 'B.E Computer Science and Engineering',
    institution: 'Anna University Affiliated Engineering College',
    location: 'Tamil Nadu, India',
    period: '2021 - 2025',
    grade: '8.4 CGPA',
    coursework: [
      'Data Structures & Algorithms',
      'Object Oriented Programming in Java',
      'Database Management Systems (DBMS)',
      'Computer Networks',
      'Operating Systems',
      'Software Engineering & System Design Basics',
    ],
  },
};

export const initialProjects: Project[] = [
  {
    id: 'hirehub-job-portal',
    title: 'HireHub Job Portal',
    subtitle: 'Full-Stack Recruitment & Placement Management Platform with Spring Boot, MySQL & Role-Based Security',
    category: 'Java Backend',
    featured: true,
    description: 'An enterprise-grade job recruitment platform empowering candidates to search and apply for jobs while enabling recruiters to post openings, filter candidates, and manage hiring workflows in real time.',
    longDescription: 'Architected and implemented an end-to-end Job Portal backend using Spring Boot and MySQL relational database. The platform implements JWT-based authentication with Spring Security for role-based access control (Admin, Recruiter, and Applicant), optimized JPA queries with indexing, dynamic resume file upload handling, and automated application status notification lifecycles.',
    keyInnovations: [
      'Engineered 40+ REST API endpoints using Spring Boot, Spring MVC, and Spring Data JPA',
      'Implemented role-based authorization (RBAC) with Spring Security and Stateless JWT tokens',
      'Optimized MySQL schema with composite indexes, reducing job search query latency by 65%',
      'Designed a multi-stage application pipeline: Applied -> Shortlisted -> Technical Round -> Hired with instant email triggers',
      'Integrated multipart file upload handling for PDF resumes with secure server-side validation',
    ],
    metrics: [
      { label: 'REST Endpoints', value: '42+ APIs' },
      { label: 'Query Latency', value: '< 25ms' },
      { label: 'Security Auth', value: 'JWT + BCrypt' },
      { label: 'Test Coverage', value: '88% JUnit' },
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'Hibernate / JPA', 'Spring Security', 'JWT', 'RESTful APIs', 'HTML5', 'CSS3', 'JavaScript', 'Maven', 'Postman'],
    githubUrl: 'https://github.com/poovarasan/hirehub-job-portal',
    liveUrl: 'https://hirehub-portal.demo.local',
    twinTalkingPoints: [
      'HireHub demonstrates complete full-cycle backend architecture: entity relationships (OneToMany, ManyToOne), DTO pattern, custom exception handlers, and pagination.',
      'Configured Spring Security filter chains with custom UserDetailsService and JWT authentication filters.',
      'Wrote comprehensive Postman collections and JUnit test suites for controller and service layers.',
    ],
  },
  {
    id: 'cloudbank-transaction-service',
    title: 'CloudBank - Banking & Transaction Microservice',
    subtitle: 'Secure Transactional Banking Backend with ACID-compliant Fund Transfers & Audit Logging',
    category: 'Spring Boot',
    featured: true,
    description: 'A transactional core banking microservice handling account creation, fund transfers, transaction statements, and concurrency-safe balance updates.',
    longDescription: 'Built a resilient backend system using Spring Boot and MySQL to process financial transactions. Utilizes @Transactional isolation levels and pessimistic locking to avoid race conditions during simultaneous fund withdrawals, paired with structured logging and audit trails.',
    keyInnovations: [
      'ACID transaction isolation guaranteeing zero double-spending during concurrent transfer requests',
      'Pessimistic locking on account balance records to handle high-frequency withdrawal queries',
      'Automated PDF account statement generation and structured JSON audit logging',
      'Custom GlobalExceptionHandler with standardized ApiError responses',
    ],
    metrics: [
      { label: 'Transaction Safety', value: '100% ACID' },
      { label: 'Concurrent Transfers', value: '500+ Req/s' },
      { label: 'Database', value: 'MySQL 8.0' },
      { label: 'Build Tool', value: 'Maven' },
    ],
    technologies: ['Java 17', 'Spring Boot', 'MySQL', 'Spring Data JPA', 'Spring Security', 'Maven', 'Swagger / OpenAPI', 'Docker'],
    githubUrl: 'https://github.com/poovarasan/cloudbank-transaction-service',
    liveUrl: 'https://cloudbank.demo.local',
    twinTalkingPoints: [
      'Demonstrates deep understanding of database concurrency, deadlocks, and transaction propagation levels (REQUIRED, REQUIRES_NEW).',
      'Implemented Swagger UI for interactive API documentation and testing.',
    ],
  },
  {
    id: 'dsa-tracker-engine',
    title: 'PlacementPrep DSA Tracker & Algorithm Engine',
    subtitle: 'Interactive Algorithm Visualizer & Placement DSA Problem Tracker built with Java & Web Technologies',
    category: 'DSA Engine',
    featured: true,
    description: 'An interactive algorithmic problem-solving dashboard tracking 280+ curated placement questions across LeetCode and GeeksforGeeks with complexity benchmarks.',
    longDescription: 'Developed a developer tool to track coding progress across Data Structures (Arrays, Strings, Linked Lists, Trees, Graphs, DP). Includes clean Java solution implementations, time & space complexity breakdowns, and pattern-based categorization (Sliding Window, Two Pointers, DFS/BFS, Kadane’s).',
    keyInnovations: [
      'Pattern-based classification covering 15+ core algorithmic paradigms',
      'Clean, modular Java reference implementations with edge-case handling',
      'Spaced repetition review scheduler for hard and frequently asked placement problems',
    ],
    metrics: [
      { label: 'Problems Solved', value: '280+ Questions' },
      { label: 'LeetCode Rating', value: '1650+' },
      { label: 'Topics Covered', value: '12 DSA Topics' },
      { label: 'Placement Ready', value: 'Top 50 Core' },
    ],
    technologies: ['Java', 'Data Structures', 'Algorithms', 'HTML5', 'CSS3', 'JavaScript', 'Git'],
    githubUrl: 'https://github.com/poovarasan/placementprep-dsa-tracker',
    liveUrl: 'https://placementprep-dsa.demo.local',
    twinTalkingPoints: [
      'Demonstrates strong problem-solving skills in Java with optimal Big-O time and space complexities.',
      'Covers essential company-specific coding questions from TCS, Infosys, Cognizant, Zoho, and product startups.',
    ],
  },
  {
    id: 'taskflow-enterprise-api',
    title: 'TaskFlow - Enterprise Task & Team Management API',
    subtitle: 'RESTful API Service for Project Scheduling, Task Delegation, and Status Tracking',
    category: 'Full Stack',
    featured: false,
    description: 'A task management backend with priority scheduling, deadline alerts, user assignments, and MySQL query optimizations.',
    longDescription: 'Engineered a modular REST API using Spring Boot with clean Separation of Concerns (Controller, Service, Repository, DTO). Features automated task status transitions, pagination & sorting via Spring Data Pageable, and MySQL relational integrity.',
    keyInnovations: [
      'Dynamic filtering and sorting using JPA Specifications and Criteria API',
      'Scheduled background cron jobs using @Scheduled for deadline reminder notifications',
      'Normalized database schema with Foreign Key cascading rules and indexing',
    ],
    metrics: [
      { label: 'API Response Time', value: '< 20ms' },
      { label: 'Pagination', value: 'Spring Pageable' },
      { label: 'Architecture', value: 'Layered MVC' },
      { label: 'Database Relations', value: 'Many-to-Many' },
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'Hibernate', 'REST APIs', 'Postman', 'Git'],
    githubUrl: 'https://github.com/poovarasan/taskflow-api',
    liveUrl: 'https://taskflow.demo.local',
    twinTalkingPoints: [
      'Shows solid grasp of Spring Boot Layered Architecture and DTO mapping.',
    ],
  },
];

export const initialSkills: SkillCategory[] = [
  {
    id: 'programming',
    name: 'Programming & Core Java',
    description: 'Core Java, Object-Oriented Programming (OOPs), Collections Framework, Exception Handling, and Modern Java 8+ features.',
    iconName: 'Code2',
    skills: [
      {
        id: 'skill-java',
        name: 'Java',
        level: 70,
        years: 3,
        highlight: true,
        category: 'programming',
        tags: ['Core Java', 'OOPs', 'Collections', 'Exception Handling', 'Java 8 Streams', 'Multithreading'],
        description: 'Strong foundation in Core Java syntax, JVM architecture, Memory management, Collections, and Exception hierarchies.',
        recommendation: 'Deepen knowledge of internal HashMap hashing and multithreading locks to advance from 70% to 85%.',
        roadmapStageNumber: 1,
        roadmapStageId: 'rm-1',
      },
      {
        id: 'skill-oop',
        name: 'Object-Oriented Programming (OOP)',
        level: 75,
        years: 3,
        highlight: true,
        category: 'programming',
        tags: ['Encapsulation', 'Inheritance', 'Polymorphism', 'Abstraction', 'SOLID Principles'],
        description: 'Building clean, modular, and maintainable object-oriented backend services following SOLID design principles.',
        recommendation: 'Practice explaining real-world SOLID refactoring in your HireHub project during technical viva rounds.',
        roadmapStageNumber: 2,
        roadmapStageId: 'rm-2',
      },
    ],
  },
  {
    id: 'backend',
    name: 'Backend & Frameworks',
    description: 'Spring Boot, RESTful Web Services, Spring Data JPA, Hibernate ORM, and Spring Security authentication.',
    iconName: 'Server',
    skills: [
      {
        id: 'skill-springboot',
        name: 'Spring Boot',
        level: 40,
        years: 2,
        highlight: true,
        category: 'backend',
        tags: ['IoC Container', 'Dependency Injection', 'Auto-Configuration', 'Spring Starters', 'Actuator'],
        description: 'Rapid backend service development with Spring Boot auto-configuration, dependency injection, and layered architecture.',
        recommendation: 'Implement custom exception handlers with @RestControllerAdvice and Spring Profiles to advance to 60%.',
        roadmapStageNumber: 5,
        roadmapStageId: 'rm-5',
      },
      {
        id: 'skill-rest-apis',
        name: 'REST APIs & Web Services',
        level: 45,
        years: 2,
        highlight: true,
        category: 'backend',
        tags: ['@RestController', 'HTTP Methods', 'DTO Pattern', 'Postman Testing', 'Swagger/OpenAPI'],
        description: 'Architecting secure RESTful API endpoints with standard HTTP status codes, validation, and JSON schemas (40+ endpoints in HireHub).',
        recommendation: 'Write comprehensive Postman test collections with automated assertions for all HireHub endpoints.',
        roadmapStageNumber: 6,
        roadmapStageId: 'rm-6',
      },
    ],
  },
  {
    id: 'database',
    name: 'Database & SQL',
    description: 'Relational database schema design, normalization, complex SQL queries, MySQL indexing, and ACID transactions.',
    iconName: 'Database',
    skills: [
      {
        id: 'skill-mysql',
        name: 'MySQL',
        level: 65,
        years: 3,
        highlight: true,
        category: 'database',
        tags: ['Complex Joins', 'Subqueries', 'B-Tree Indexing', 'ACID Transactions', 'Query Optimization'],
        description: 'Writing high-performance relational queries, creating composite indexes, and managing data integrity for backend services.',
        recommendation: 'Analyze slow queries using EXPLAIN and practice Nth highest salary / window functions.',
        roadmapStageNumber: 4,
        roadmapStageId: 'rm-4',
      },
      {
        id: 'skill-db-design',
        name: 'Database Schema Design & Normalization',
        level: 60,
        years: 3,
        highlight: false,
        category: 'database',
        tags: ['1NF to 3NF', 'Foreign Keys', 'ER Diagrams', 'Data Integrity', 'Cascade Rules'],
        description: 'Designing normalized relational schemas that eliminate redundancy and enforce referential integrity across entities.',
        recommendation: 'Review entity relationships (OneToMany, ManyToOne) and indexing trade-offs for production workloads.',
        roadmapStageNumber: 4,
        roadmapStageId: 'rm-4',
      },
    ],
  },
  {
    id: 'frontend',
    name: 'Frontend & Web Technologies',
    description: 'HTML5, CSS3, JavaScript ES6+, responsive UI design, and asynchronous client-server integration.',
    iconName: 'Layout',
    skills: [
      {
        id: 'skill-html',
        name: 'HTML',
        level: 75,
        years: 3,
        highlight: true,
        category: 'frontend',
        tags: ['Semantic HTML5', 'Forms & Validation', 'DOM Structure', 'Accessibility'],
        description: 'Building accessible, semantic web structures with modern HTML5 elements and responsive layouts.',
        recommendation: 'Utilize semantic markup and structured data for optimal browser rendering and accessibility.',
        roadmapStageNumber: 9,
        roadmapStageId: 'rm-9',
      },
      {
        id: 'skill-css',
        name: 'CSS',
        level: 70,
        years: 3,
        highlight: true,
        category: 'frontend',
        tags: ['Flexbox', 'CSS Grid', 'Media Queries', 'CSS Variables', 'Animations'],
        description: 'Creating modern, responsive user interfaces with CSS Flexbox, Grid, custom properties, and sleek dark modes.',
        recommendation: 'Master responsive breakpoints and mobile-first design patterns for desktop and mobile clients.',
        roadmapStageNumber: 9,
        roadmapStageId: 'rm-9',
      },
      {
        id: 'skill-javascript',
        name: 'JavaScript',
        level: 55,
        years: 2,
        highlight: true,
        category: 'frontend',
        tags: ['ES6+', 'Fetch API', 'Async/Await', 'Promises', 'Event Handling'],
        description: 'Connecting frontend clients to Java Spring Boot REST APIs with asynchronous data handling and DOM manipulation.',
        recommendation: 'Practice handling async API error responses and token expiration lifecycles in JavaScript.',
        roadmapStageNumber: 9,
        roadmapStageId: 'rm-9',
      },
    ],
  },
  {
    id: 'dsa',
    name: 'DSA & Algorithms',
    description: 'Data Structures, Algorithmic Problem Solving, Arrays, Strings, Trees, Graphs, Dynamic Programming, and Big-O Complexity.',
    iconName: 'Cpu',
    skills: [
      {
        id: 'skill-dsa',
        name: 'DSA',
        level: 35,
        years: 3,
        highlight: true,
        category: 'dsa',
        tags: ['Arrays & Strings', 'Two Pointers', 'Binary Trees', 'Graphs BFS/DFS', 'Dynamic Programming'],
        description: 'Algorithmic problem solving with clean Java code adhering to strict time and space complexity constraints.',
        recommendation: 'Solve 20 more medium-level Graph and DP problems from Striver SDE sheet to advance to 60%.',
        roadmapStageNumber: 3,
        roadmapStageId: 'rm-3',
      },
      {
        id: 'skill-dsa-complexity',
        name: 'Problem Solving & Complexity Analysis',
        level: 40,
        years: 3,
        highlight: false,
        category: 'dsa',
        tags: ['Big-O Notation', 'Time Optimization', 'Space Reduction', 'Recursive Patterns'],
        description: 'Analyzing worst-case and amortized algorithmic complexities and optimizing memory footprints in Java.',
        recommendation: 'State time and space complexity aloud before coding any problem in placement interviews.',
        roadmapStageNumber: 3,
        roadmapStageId: 'rm-3',
      },
    ],
  },
];

export const initialExperiences: ExperienceItem[] = [
  {
    id: 'exp-hirehub-lead',
    role: 'Lead Backend Developer & System Architect',
    company: 'HireHub Job Portal Project',
    location: 'Tamil Nadu, India',
    period: '2024 - Present',
    type: 'Project Leadership',
    summary: 'Spearheaded the complete architectural design, REST API engineering, and MySQL database modeling for the HireHub Job Portal.',
    achievements: [
      'Designed and developed 40+ REST API endpoints using Spring Boot, Spring Data JPA, and MySQL.',
      'Implemented role-based security using Spring Security and JWT authentication for Applicants, Recruiters, and Admins.',
      'Reduced database query execution times by 65% by creating targeted composite indexes on job searches.',
      'Authored automated unit tests with JUnit and Mockito achieving 88% service layer test coverage.',
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'Spring Security', 'JWT', 'Hibernate', 'Postman', 'Maven'],
    endorsement: {
      author: 'Dr. K. Ramesh',
      role: 'Head of Computer Science Dept, Anna University Affiliated College',
      text: 'Poovarasan has shown exceptional aptitude in backend development, clean architecture, and Java programming. His HireHub project exemplifies production-quality engineering standards.',
    },
  },
  {
    id: 'exp-academic-intern',
    role: 'Java & Web Development Intern / Trainee',
    company: 'TechCraft Solutions',
    location: 'Tamil Nadu, India',
    period: '2023 - 2024',
    type: 'Internship',
    summary: 'Contributed to the development of enterprise Java web modules, relational database schemas, and frontend interface integrations.',
    achievements: [
      'Developed CRUD modules for employee data management utilizing Core Java, JDBC, and MySQL.',
      'Collaborated on creating responsive HTML/CSS/JavaScript interfaces integrated with REST backends.',
      'Participated in code reviews, resolving 20+ bug tickets and optimizing slow SQL queries.',
    ],
    technologies: ['Java', 'MySQL', 'JDBC', 'HTML5', 'CSS3', 'JavaScript', 'Git'],
  },
];

export const initialDSAProblems: DSAProblem[] = [
  {
    id: 'dsa-1',
    title: 'Two Sum & 3Sum Problem',
    difficulty: 'Easy',
    category: 'Arrays & Hashing',
    platform: 'LeetCode',
    status: 'Solved',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(N)',
    keyConcepts: ['HashMap', 'Two Pointers', 'Array Traversal'],
  },
  {
    id: 'dsa-2',
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'Medium',
    category: 'Sliding Window',
    platform: 'LeetCode',
    status: 'Solved',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(min(N, M))',
    keyConcepts: ['Sliding Window', 'HashSet', 'Index Tracking'],
  },
  {
    id: 'dsa-3',
    title: 'Reverse Linked List & Detect Cycle in Linked List',
    difficulty: 'Easy',
    category: 'Linked Lists',
    platform: 'LeetCode',
    status: 'Solved',
    timeComplexity: 'O(N)',
    spaceComplexity: 'O(1)',
    keyConcepts: ['Floyd’s Cycle Detection', 'Pointer Manipulation', 'Fast & Slow Pointers'],
  },
  {
    id: 'dsa-4',
    title: 'Lowest Common Ancestor in Binary Search Tree',
    difficulty: 'Medium',
    category: 'Trees & BST',
    platform: 'LeetCode',
    status: 'Solved',
    timeComplexity: 'O(H)',
    spaceComplexity: 'O(H)',
    keyConcepts: ['BST Properties', 'Recursion', 'Tree Traversal'],
  },
  {
    id: 'dsa-5',
    title: '0/1 Knapsack Problem & Subset Sum',
    difficulty: 'Medium',
    category: 'Dynamic Programming',
    platform: 'GeeksforGeeks',
    status: 'Solved',
    timeComplexity: 'O(N * W)',
    spaceComplexity: 'O(N * W)',
    keyConcepts: ['Memoization', 'Tabulation', 'State Transitions'],
  },
  {
    id: 'dsa-6',
    title: 'Number of Islands (BFS / DFS)',
    difficulty: 'Medium',
    category: 'Graphs & Grid',
    platform: 'LeetCode',
    status: 'Solved',
    timeComplexity: 'O(M * N)',
    spaceComplexity: 'O(M * N)',
    keyConcepts: ['Breadth-First Search', 'Depth-First Search', 'Matrix Traversal'],
  },
  {
    id: 'dsa-7',
    title: 'Search in Rotated Sorted Array',
    difficulty: 'Medium',
    category: 'Binary Search',
    platform: 'LeetCode',
    status: 'Solved',
    timeComplexity: 'O(log N)',
    spaceComplexity: 'O(1)',
    keyConcepts: ['Modified Binary Search', 'Boundary Conditions'],
  },
  {
    id: 'dsa-8',
    title: 'Implement Queue using Stacks & LRU Cache',
    difficulty: 'Medium',
    category: 'Stack & Queue',
    platform: 'LeetCode',
    status: 'Solved',
    timeComplexity: 'O(1) amortized',
    spaceComplexity: 'O(N)',
    keyConcepts: ['Doubly Linked List', 'HashMap', 'LIFO/FIFO'],
  },
];

export const initialRoadmap: RoadmapMilestone[] = [
  {
    id: 'rm-1',
    stageNumber: 1,
    title: '1. Java Fundamentals',
    category: 'Core Language',
    status: 'Completed',
    progress: 100,
    description: 'Master core Java syntax, data types, control flow, operators, memory management (Stack vs. Heap), JVM, JRE, JDK architecture, and garbage collection mechanisms.',
    learningTopics: [
      'JVM Architecture, Bytecode & ClassLoader',
      'Primitive vs Reference Data Types',
      'Control Flow & Loops (if-else, switch, for/while)',
      'Memory Allocation (Stack vs Heap)',
      'Garbage Collection Fundamentals',
      'String & StringBuilder Immutability',
    ],
    recommendedPractice: 'Build a command-line Student Management System implementing data validation, custom utility classes, and formatted console outputs.',
    skillsCovered: ['Java Syntax', 'JVM Architecture', 'Memory Model', 'Strings & Arrays'],
    resources: [
      { name: 'Oracle Java Documentation' },
      { name: 'Java Programming Masterclass' },
    ],
    estimatedHours: '25 Hours',
    targetSkillId: 'core-java',
  },
  {
    id: 'rm-2',
    stageNumber: 2,
    title: '2. OOP and Collections',
    category: 'OOP & Data Structures',
    status: 'Completed',
    progress: 100,
    description: 'Understand the four pillars of OOP (Encapsulation, Inheritance, Polymorphism, Abstraction), interfaces, abstract classes, the Java Collections Framework, and Java 8 Streams & Lambdas.',
    learningTopics: [
      'Encapsulation, Inheritance, Polymorphism & Abstraction',
      'Interfaces, Abstract Classes & Multiple Inheritance rules',
      'List (ArrayList, LinkedList, Vector)',
      'Set (HashSet, LinkedHashSet, TreeSet)',
      'Map (HashMap internal hashing, TreeMap, ConcurrentHashMap)',
      'Queue, Deque & PriorityQueue',
      'Java 8 Streams API, Predicates, Lambdas & Optionals',
    ],
    recommendedPractice: 'Implement a custom Generic HashMap from scratch with collision resolution (chaining) and custom equals/hashCode methods.',
    skillsCovered: ['OOP Pillars', 'Collections Framework', 'Generics', 'Java 8 Streams'],
    resources: [
      { name: 'Effective Java by Joshua Bloch' },
      { name: 'Baeldung Collections Guide' },
    ],
    estimatedHours: '35 Hours',
    targetSkillId: 'oop-collections',
  },
  {
    id: 'rm-3',
    stageNumber: 3,
    title: '3. DSA',
    category: 'Algorithms & Problem Solving',
    status: 'In Progress',
    progress: 85,
    description: 'Master core data structures and algorithmic problem-solving techniques in Java with strict Time and Space complexity optimization for placement coding assessments.',
    learningTopics: [
      'Time & Space Complexity (Big-O Notation)',
      'Arrays & Strings (Two Pointers, Sliding Window, Kadane’s)',
      'Linked Lists (Floyd Cycle, Reversal, Merge Operations)',
      'Stacks & Queues (Monotonic Stack, LRU Cache)',
      'Binary Trees, BST & Traversals (Inorder, Preorder, Postorder, BFS)',
      'Heap & PriorityQueue (Top K Frequent, Median Finding)',
      'Graph Traversals (BFS, DFS, Dijkstra, Cycle Detection)',
      'Dynamic Programming (0/1 Knapsack, LCS, Grid Paths)',
    ],
    recommendedPractice: 'Solve 150+ curated LeetCode / GeeksforGeeks problems (Blind 75 + Striver SDE Sheet) maintaining high speed and clean Java syntax.',
    skillsCovered: ['Arrays & Strings', 'Trees & Graphs', 'Dynamic Programming', 'Complexity Analysis'],
    resources: [
      { name: 'LeetCode Problem Archive' },
      { name: 'TakeUForward Striver SDE Sheet' },
    ],
    estimatedHours: '60 Hours',
    targetSkillId: 'dsa',
  },
  {
    id: 'rm-4',
    stageNumber: 4,
    title: '4. SQL and MySQL',
    category: 'Database & Storage',
    status: 'Completed',
    progress: 95,
    description: 'Design robust relational database schemas, execute complex multi-table joins, subqueries, indexing for fast lookups, normalization (1NF-3NF), and ACID transactions.',
    learningTopics: [
      'DDL, DML, DQL & TCL Commands',
      'Complex Joins (INNER, LEFT, RIGHT, FULL, SELF)',
      'Subqueries, Correlated Queries & Window Functions',
      'Database Normalization (1NF, 2NF, 3NF, BCNF)',
      'B-Tree Indexing & Query Execution Plans (EXPLAIN)',
      'ACID Properties, Transaction Isolation Levels & Locking',
      'Stored Procedures, Triggers & Views',
    ],
    recommendedPractice: 'Design the relational schema for HireHub Job Portal with composite indexes, foreign key constraints, and write optimized query benchmarks for job filtering.',
    skillsCovered: ['SQL Queries', 'MySQL Indexing', 'Schema Normalization', 'ACID Transactions'],
    resources: [
      { name: 'MySQL Official Manual' },
      { name: 'LeetCode Database 50' },
    ],
    estimatedHours: '30 Hours',
    targetSkillId: 'sql-mysql',
  },
  {
    id: 'rm-5',
    stageNumber: 5,
    title: '5. Spring Boot',
    category: 'Backend Framework',
    status: 'Completed',
    progress: 92,
    description: 'Learn enterprise application development with the Spring Boot ecosystem, Inversion of Control (IoC), Dependency Injection (DI), component annotations, and auto-configuration.',
    learningTopics: [
      'Spring Framework Architecture & IoC Container',
      'Dependency Injection (@Autowired, Constructor Injection)',
      'Spring Boot Starters, Auto-Configuration & @SpringBootApplication',
      'Core Annotations (@Component, @Service, @Repository, @Configuration)',
      'application.properties / application.yml & Profiles (dev, prod)',
      'Spring Boot Actuator for health metrics and monitoring',
    ],
    recommendedPractice: 'Initialize a clean multi-module Spring Boot application using Spring Initializr with custom profile-specific configurations and bean lifecycle logging.',
    skillsCovered: ['Spring Core', 'Dependency Injection', 'Auto-Configuration', 'Spring Profiles'],
    resources: [
      { name: 'Spring.io Official Guides' },
      { name: 'Spring Boot in Action' },
    ],
    estimatedHours: '30 Hours',
    targetSkillId: 'spring-boot',
  },
  {
    id: 'rm-6',
    stageNumber: 6,
    title: '6. REST APIs',
    category: 'API Engineering',
    status: 'Completed',
    progress: 94,
    description: 'Architect secure, standard-compliant RESTful Web Services in Spring Boot, handling HTTP methods, DTO request validation, pagination, and unified error handling.',
    learningTopics: [
      'REST Principles & HTTP Methods (GET, POST, PUT, DELETE, PATCH)',
      'HTTP Status Codes (200, 201, 400, 401, 403, 404, 500)',
      '@RestController, @RequestMapping, @PathVariable, @RequestParam, @RequestBody',
      'DTO Pattern & Bean Validation (@Valid, @NotNull, @Size, @Email)',
      'Global Exception Handling with @RestControllerAdvice & @ExceptionHandler',
      'API Documentation using Swagger / OpenAPI 3',
      'Comprehensive API Testing with Postman and Automated Collections',
    ],
    recommendedPractice: 'Develop and test 40+ REST API endpoints for the HireHub Job Portal with standardized JSON responses and Swagger API documentation.',
    skillsCovered: ['RESTful Web Services', '@RestController', 'DTO Validation', 'Exception Handling', 'Postman'],
    resources: [
      { name: 'REST API Best Practices' },
      { name: 'OpenAPI Specification Guide' },
    ],
    estimatedHours: '35 Hours',
    targetSkillId: 'rest-apis',
  },
  {
    id: 'rm-7',
    stageNumber: 7,
    title: '7. JPA/Hibernate',
    category: 'Data Persistence',
    status: 'In Progress',
    progress: 80,
    description: 'Master Object-Relational Mapping (ORM) using Hibernate and Spring Data JPA to interact seamlessly with MySQL databases without boilerplate JDBC code.',
    learningTopics: [
      'ORM Concepts & JPA Architecture vs Hibernate Provider',
      'Entity Lifecycle States (Transient, Persistent, Detached, Removed)',
      'Entity Relationships (@OneToOne, @OneToMany, @ManyToOne, @ManyToMany)',
      'Fetch Types (FetchType.LAZY vs FetchType.EAGER) & N+1 Query Problem',
      'Spring Data JPA Repositories (JpaRepository, CrudRepository)',
      'Custom JPQL Queries, Native SQL & @Query Annotations',
      'Pagination (Pageable, PageRequest) & Dynamic Sorting',
      'First-Level vs Second-Level Caching Concepts',
    ],
    recommendedPractice: 'Refactor HireHub repository layer to eliminate N+1 queries using @EntityGraph and implement paginated search for job listings with multiple filter criteria.',
    skillsCovered: ['Hibernate ORM', 'Spring Data JPA', 'Entity Relationships', 'JPQL', 'Pagination'],
    resources: [
      { name: 'Spring Data JPA Docs' },
      { name: 'High-Performance Java Persistence by Vlad Mihalcea' },
    ],
    estimatedHours: '30 Hours',
    targetSkillId: 'jpa-hibernate',
  },
  {
    id: 'rm-8',
    stageNumber: 8,
    title: '8. Git and GitHub',
    category: 'Version Control & DevOps',
    status: 'Completed',
    progress: 90,
    description: 'Master distributed version control with Git and collaborative project management on GitHub, including branching strategies, pull requests, and CI/CD basics.',
    learningTopics: [
      'Git Architecture (Working Dir, Staging Area, Local Repo, Remote)',
      'Essential Commands (git init, add, commit, status, log, diff)',
      'Branching & Merging (feature branches, hotfixes, merge conflicts resolution)',
      'Git Stash, Rebase vs Merge, and Cherry-pick',
      'GitHub Workflows (Forks, Pull Requests, Code Reviews, Issue Tracking)',
      '.gitignore configurations for Java/Maven/IntelliJ artifacts',
      'Introduction to GitHub Actions for Automated Build Testing',
    ],
    recommendedPractice: 'Maintain the HireHub project repository with meaningful conventional commit messages, feature branches, pull request reviews, and GitHub Actions build verification.',
    skillsCovered: ['Git Version Control', 'GitHub Collaboration', 'Branching & Merging', 'Pull Requests'],
    resources: [
      { name: 'Pro Git Book' },
      { name: 'GitHub Skills Interactive Lab' },
    ],
    estimatedHours: '20 Hours',
    targetSkillId: 'git-github',
  },
  {
    id: 'rm-9',
    stageNumber: 9,
    title: '9. Backend Project Development',
    category: 'Full System Architecture',
    status: 'In Progress',
    progress: 88,
    description: 'Design and build end-to-end production-ready backend systems incorporating security, database modeling, business logic layers, and testing (demonstrated via HireHub Job Portal).',
    learningTopics: [
      'Three-Tier Layered Architecture (Controller, Service, Repository)',
      'Spring Security & Stateless JWT Authentication with BCrypt password hashing',
      'Role-Based Access Control (Admin, Recruiter, Applicant)',
      'Multipart File Upload handling for PDF resumes with file validation',
      'Unit & Integration Testing with JUnit 5 and Mockito (@SpringBootTest)',
      'Database Schema Migration with Flyway / Liquibase basics',
      'Application Containerization with Docker & docker-compose',
    ],
    recommendedPractice: 'Deploy HireHub Job Portal with Spring Security JWT, Docker containerization with MySQL, and complete JUnit test coverage across service layers.',
    skillsCovered: ['HireHub Job Portal', 'Spring Security', 'JWT Authentication', 'JUnit & Mockito', 'Docker Basics'],
    resources: [
      { name: 'HireHub Architecture Documentation' },
      { name: 'Clean Architecture by Robert C. Martin' },
    ],
    estimatedHours: '50 Hours',
    targetSkillId: 'backend-project',
  },
  {
    id: 'rm-10',
    stageNumber: 10,
    title: '10. Interview Preparation',
    category: 'Placement & Career Readiness',
    status: 'In Progress',
    progress: 75,
    description: 'Prepare for campus drives and product company interviews covering Core Java viva questions, DBMS/SQL challenges, Low-Level System Design (LLD), live coding, and HR STAR behavioral questions.',
    learningTopics: [
      'Top 100 Core Java Technical Interview Questions & Internal Mechanics',
      'OOPs & SOLID Principles Architecture Explanations',
      'Live Coding & Algorithmic Problem Solving on Whiteboard/IDE',
      'Low-Level System Design (LLD): Parking Lot, Elevator System, Job Portal',
      'SQL Query Formulation under Pressure (Nth Highest Salary, Self Joins)',
      'STAR Method for HR & Behavioral Questions (Situation, Task, Action, Result)',
      'Resume Project Defense & Deep Technical Walkthroughs',
    ],
    recommendedPractice: 'Conduct 5 full-length mock technical rounds using the Personal AI Career Twin simulator and write LLD class diagrams for 3 classic design problems.',
    skillsCovered: ['Technical Interviews', 'LLD System Design', 'Project Defense', 'STAR Behavioral HR', 'Mock Rounds'],
    resources: [
      { name: 'Personal AI Career Twin Mock Simulator' },
      { name: 'Grokking the Low Level Design Interview' },
    ],
    estimatedHours: '40 Hours',
    targetSkillId: 'interview-prep',
  },
];

export const initialSkillGaps: SkillGapItem[] = [
  {
    id: 'sg-1',
    skill: 'Core Java',
    category: 'Core Java',
    requiredLevel: 95,
    currentLevel: 94,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['JVM Garbage Collection tuning details', 'WeakReference vs SoftReference memory nuances'],
    recommendedTopics: [
      'JVM Architecture & ClassLoader hierarchy',
      'Memory Management (Stack vs Heap allocation)',
      'Java 8+ Features (Streams, Lambdas, Optional, Default methods)',
      'Multithreading basics (Thread lifecycle, Synchronization, Volatile)',
    ],
    recommendation: 'Exceptional core foundation! Revise internal mechanics of JVM memory models and class loading for technical viva rounds.',
    status: 'Mastered',
    roadmapStageId: 'rm-1',
    roadmapStageNumber: 1,
  },
  {
    id: 'sg-2',
    skill: 'OOP',
    category: 'Core Java',
    requiredLevel: 95,
    currentLevel: 92,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['Design Patterns application (Factory, Builder, Observer)', 'SOLID principles code refactoring'],
    recommendedTopics: [
      'Four Pillars: Encapsulation, Inheritance, Polymorphism, Abstraction',
      'Abstract Classes vs Interfaces (Default & Static methods)',
      'SOLID Principles (SRP, OCP, LSP, ISP, DIP) in practical Java',
      'Composition over Inheritance and Coupling/Cohesion metrics',
    ],
    recommendation: 'Solid grasp demonstrated in HireHub architecture. Practice explaining SOLID principles with live code examples in interviews.',
    status: 'Mastered',
    roadmapStageId: 'rm-2',
    roadmapStageNumber: 2,
  },
  {
    id: 'sg-3',
    skill: 'Java Collections',
    category: 'Core Java',
    requiredLevel: 90,
    currentLevel: 90,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['ConcurrentHashMap segment locking vs synchronized collections', 'Custom Comparator vs Comparable edge cases'],
    recommendedTopics: [
      'Internal working of HashMap (Buckets, Hash code, Treeify threshold)',
      'List vs Set vs Map vs Queue performance trade-offs',
      'Fail-Fast vs Fail-Safe Iterators',
      'PriorityQueue & TreeMap internal binary heap / red-black tree structures',
    ],
    recommendation: 'Mastery is on point! Review internal hashing collision mechanics and time complexity of all collection operations.',
    status: 'Mastered',
    roadmapStageId: 'rm-2',
    roadmapStageNumber: 2,
  },
  {
    id: 'sg-4',
    skill: 'Exception Handling',
    category: 'Core Java',
    requiredLevel: 90,
    currentLevel: 88,
    priority: 'Medium',
    importance: 'High',
    isCurrentSkill: true,
    missingSkills: ['Multi-catch vs chained exceptions in high-load scenarios', 'Suppressed exceptions in try-with-resources'],
    recommendedTopics: [
      'Checked vs Unchecked Exceptions hierarchy',
      'try-with-resources & AutoCloseable interface',
      'Custom Application Exception hierarchies (e.g. ResourceNotFoundException)',
      'Global Exception Handling with Spring @RestControllerAdvice',
    ],
    recommendation: 'Strong implementation in HireHub. Ensure you can explain best practices like avoiding empty catch blocks and preserving stack traces.',
    status: 'On Track',
    roadmapStageId: 'rm-1',
    roadmapStageNumber: 1,
  },
  {
    id: 'sg-5',
    skill: 'DSA',
    category: 'Core Java',
    requiredLevel: 90,
    currentLevel: 84,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['Graph cycle detection (Tarjan / Kosaraju)', 'Advanced Dynamic Programming (2D/3D state tabulation)'],
    recommendedTopics: [
      'Two Pointers & Sliding Window techniques',
      'Binary Trees & BST Traversals and Lowest Common Ancestor',
      'Graph BFS/DFS & Shortest Path algorithms (Dijkstra)',
      '0/1 Knapsack, Subset Sum, Longest Common Subsequence DP patterns',
    ],
    recommendation: '280+ problems solved. Solve 20 more medium-level Graph and DP problems to ensure 100% confidence in technical screening rounds.',
    status: 'On Track',
    roadmapStageId: 'rm-3',
    roadmapStageNumber: 3,
  },
  {
    id: 'sg-6',
    skill: 'SQL and MySQL',
    category: 'Database',
    requiredLevel: 90,
    currentLevel: 91,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['Query Plan analysis with EXPLAIN ANALYZE', 'Deadlock detection and optimistic vs pessimistic locking'],
    recommendedTopics: [
      'Complex Multi-Table Joins & Correlated Subqueries',
      'Database Normalization (1NF through BCNF)',
      'B-Tree Indexing and Composite Index selectivity',
      'ACID Properties, Transaction Isolation Levels & Lock Contention',
    ],
    recommendation: 'Excellent proficiency demonstrated in HireHub schema optimization. Practice Nth highest salary and window functions.',
    status: 'Mastered',
    roadmapStageId: 'rm-4',
    roadmapStageNumber: 4,
  },
  {
    id: 'sg-7',
    skill: 'Spring Boot',
    category: 'Frameworks',
    requiredLevel: 90,
    currentLevel: 92,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['Custom Auto-Configuration creation', 'Spring Boot Actuator custom health indicators'],
    recommendedTopics: [
      'Inversion of Control (IoC) & Dependency Injection (DI)',
      'Spring Boot Starters & Auto-configuration mechanism',
      '@Component, @Service, @Repository, @Configuration scopes',
      'Multi-environment profiles and application.yml configuration',
    ],
    recommendation: 'High enterprise-ready competence! You have proven this throughout HireHub development.',
    status: 'Mastered',
    roadmapStageId: 'rm-5',
    roadmapStageNumber: 5,
  },
  {
    id: 'sg-8',
    skill: 'REST APIs',
    category: 'Frameworks',
    requiredLevel: 90,
    currentLevel: 93,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['API Idempotency & ETag caching headers', 'HATEOAS and REST maturity models'],
    recommendedTopics: [
      'HTTP Methods, Status Codes & Idempotency semantics',
      'DTO Pattern and JSR-380 Validation (@Valid, @NotNull)',
      'Unified Error Response schemas with @ControllerAdvice',
      'Swagger / OpenAPI 3.0 Documentation & Postman Test Suites',
    ],
    recommendation: 'Superb API development capabilities with 40+ endpoints built in HireHub.',
    status: 'Mastered',
    roadmapStageId: 'rm-6',
    roadmapStageNumber: 6,
  },
  {
    id: 'sg-9',
    skill: 'JPA/Hibernate',
    category: 'Frameworks',
    requiredLevel: 85,
    currentLevel: 80,
    priority: 'High',
    importance: 'High',
    isCurrentSkill: true,
    missingSkills: ['N+1 Query Problem prevention with @EntityGraph and JOIN FETCH', 'Second-level caching (Ehcache/Redis) with Hibernate'],
    recommendedTopics: [
      'Entity Lifecycle States (Transient, Persistent, Detached, Removed)',
      'Relationships: @OneToMany, @ManyToOne, @ManyToMany with CascadeType',
      'FetchType.LAZY vs EAGER performance implications',
      'Spring Data JPA custom JPQL queries, Native SQL & Pagination',
    ],
    recommendation: 'Focus on eliminating N+1 query patterns and mastering lazy loading proxies to ensure optimal query performance in production.',
    status: 'Needs Practice',
    roadmapStageId: 'rm-7',
    roadmapStageNumber: 7,
  },
  {
    id: 'sg-10',
    skill: 'Git and GitHub',
    category: 'Tools & Version Control',
    requiredLevel: 85,
    currentLevel: 88,
    priority: 'Medium',
    importance: 'High',
    isCurrentSkill: true,
    missingSkills: ['Interactive Rebase (git rebase -i) and Git bisect for bug hunting', 'GitHub Actions workflow file authoring'],
    recommendedTopics: [
      'Branching Strategies (GitFlow, feature branches)',
      'Resolving Merge Conflicts cleanly',
      'Pull Request creation, code review conventions & squashing',
      'Git Stash, Revert, Reset (soft/hard) and .gitignore rules',
    ],
    recommendation: 'Proficient! Continue using Git feature branch workflows for all your upcoming project enhancements.',
    status: 'Mastered',
    roadmapStageId: 'rm-8',
    roadmapStageNumber: 8,
  },
  {
    id: 'sg-11',
    skill: 'Backend Project Development',
    category: 'Software Engineering',
    requiredLevel: 90,
    currentLevel: 86,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: true,
    missingSkills: ['Comprehensive JUnit 5 & Mockito test suite coverage', 'Docker containerization and multi-container deployment'],
    recommendedTopics: [
      'Layered Architecture (Controller-Service-Repository-DTO)',
      'Spring Security & Stateless JWT Authentication filter chains',
      'Multipart file upload and server-side validation for resumes',
      'Integration testing with @SpringBootTest and TestContainers',
    ],
    recommendation: 'HireHub is a standout project! Elevate it further by containerizing with Docker and adding automated JUnit service tests.',
    status: 'On Track',
    roadmapStageId: 'rm-9',
    roadmapStageNumber: 9,
  },
  {
    id: 'sg-12',
    skill: 'Interview Preparation',
    category: 'Interview Prep',
    requiredLevel: 90,
    currentLevel: 78,
    priority: 'High',
    importance: 'Critical',
    isCurrentSkill: false,
    missingSkills: ['Low-Level Design (LLD) object models under time constraints', 'STAR framework articulation for behavioral HR questions'],
    recommendedTopics: [
      'Top 100 Core Java & Spring Boot Interview Questions',
      'Low-Level System Design (LLD Parking Lot, Job Portal, Library)',
      'Complex SQL query writing on whiteboard/screen share',
      'STAR Method: Situation, Task, Action, Result for HR rounds',
    ],
    recommendation: 'Actively simulate technical and HR mock interview rounds with your Personal AI Career Twin to build high verbal confidence.',
    status: 'Needs Practice',
    roadmapStageId: 'rm-10',
    roadmapStageNumber: 10,
  },
];

export const initialJobs: JobOpportunity[] = [
  {
    id: 'job-1',
    title: 'Java Backend Developer (Entry / Fresher)',
    company: 'Zoho Corporation',
    location: 'Chennai / Tenkasi, Tamil Nadu',
    type: 'Campus Drive',
    matchScore: 96,
    salaryRange: '₹6.5 - 8.5 LPA',
    skillsRequired: ['Java', 'OOPs', 'MySQL', 'Data Structures & Algorithms', 'C/Java Problem Solving'],
    status: 'Interview Scheduled',
    deadline: '2025-04-15',
  },
  {
    id: 'job-2',
    title: 'Associate Software Engineer - Java & Spring Boot',
    company: 'Cognizant (CTS)',
    location: 'Coimbatore / Chennai, Tamil Nadu',
    type: 'Campus Drive',
    matchScore: 94,
    salaryRange: '₹5.5 - 7.2 LPA',
    skillsRequired: ['Core Java', 'Spring Boot', 'MySQL', 'REST APIs', 'HTML/CSS/JS'],
    status: 'Applied',
    deadline: '2025-04-20',
  },
  {
    id: 'job-3',
    title: 'Junior Java Backend Engineer',
    company: 'Freshworks',
    location: 'Chennai, Tamil Nadu / Remote',
    type: 'Full-time',
    matchScore: 91,
    salaryRange: '₹8.0 - 12.0 LPA',
    skillsRequired: ['Java 17', 'Spring Boot', 'MySQL', 'Git', 'RESTful Services', 'DSA'],
    status: 'Bookmarked',
    deadline: '2025-04-30',
  },
  {
    id: 'job-4',
    title: 'Software Development Engineer - Backend',
    company: 'TCS Digital',
    location: 'Chennai, Tamil Nadu',
    type: 'Campus Drive',
    matchScore: 93,
    salaryRange: '₹7.0 - 9.0 LPA',
    skillsRequired: ['Java', 'Spring Framework', 'DBMS', 'DSA', 'Problem Solving'],
    status: 'Applied',
    deadline: '2025-05-10',
  },
  {
    id: 'job-5',
    title: 'Java Developer Trainee',
    company: 'Infosys (Specialist Programmer)',
    location: 'Bangalore / Chennai / Mysore',
    type: 'Campus Drive',
    matchScore: 90,
    salaryRange: '₹9.5 LPA',
    skillsRequired: ['Advanced Java', 'DSA', 'Spring Boot', 'Relational Databases'],
    status: 'Bookmarked',
    deadline: '2025-05-15',
  },
];

export const initialInterviewScenarios: InterviewScenario[] = [
  {
    id: 'java-oops-solid',
    title: 'Core Java OOPs Concepts & SOLID Principles in Practice',
    category: 'Core Java & OOPs',
    difficulty: 'Placement / Entry',
    description: 'Demonstrate real-world application of Encapsulation, Polymorphism, Abstraction, and SOLID design principles in Java backend projects.',
    question: 'How did you apply OOPs concepts and SOLID principles in your HireHub Job Portal project? Explain with concrete code architecture examples.',
    keyEvaluationCriteria: [
      'Encapsulation via private entity fields and validated getters/setters',
      'Abstraction & Dependency Inversion using Interfaces (e.g. JobService interface and JobServiceImpl)',
      'Single Responsibility Principle (SRP) separating Controllers, Services, and Repositories',
      'Polymorphism in custom exception handling and generic DTO responses',
    ],
    suggestedTwinAnswer: `In my HireHub Job Portal project, I implemented OOPs and SOLID principles throughout the layered architecture:
1. **Single Responsibility Principle (SRP)**: Each class has one focused duty. The \`JobController\` only handles HTTP request validation and mapping, \`JobService\` contains the core business logic (filtering, application status transitions), and \`JobRepository\` strictly manages database persistence queries.
2. **Interface Abstraction & Dependency Inversion**: I defined interfaces such as \`JobService\` and \`UserService\` and injected them into controllers using Spring's \`@Autowired\` constructor injection. This decouples the client from concrete implementations, making unit testing with Mockito effortless.
3. **Encapsulation**: Domain models (\`User\`, \`Job\`, \`Application\`) keep fields private and expose controlled access methods. Sensitive fields like passwords are encrypted using BCrypt prior to persistence.
4. **Polymorphism**: Implemented a unified \`ApiResponse<T>\` generic wrapper and polymorphic exception handling via \`@RestControllerAdvice\` to return consistent JSON error envelopes across all endpoints.`,
    sampleFollowUps: [
      'What is the difference between an Abstract Class and an Interface in Java 8+?',
      'Why should we prefer constructor injection over field injection in Spring Boot?',
      'How does HashMap resolve hash collisions internally in Java 8?',
    ],
  },
  {
    id: 'spring-boot-architecture',
    title: 'Spring Boot REST API Architecture & Transaction Management',
    category: 'Spring Boot & Microservices',
    difficulty: 'Placement / Entry',
    description: 'Explain the complete request-response lifecycle of a Spring Boot application and how JPA handles transactions.',
    question: 'Walk me through what happens when an applicant clicks "Apply Job" in HireHub. How does the request flow through Spring Boot, Security, and MySQL?',
    keyEvaluationCriteria: [
      'DispatcherServlet and Spring MVC filter lifecycle',
      'Spring Security JWT authentication filter checking Authorization header',
      '@Transactional propagation for atomic application creation',
      'JPA Hibernate entity state transitions and MySQL INSERT execution',
    ],
    suggestedTwinAnswer: `Here is the end-to-end request lifecycle when an applicant applies for a job in HireHub:
1. **Request Ingress & JWT Filter**: The client sends a \`POST /api/applications\` request with the JWT token in the \`Authorization: Bearer <token>\` header.
2. **Security Interception**: Our custom \`JwtAuthenticationFilter\` intercepts the request, extracts the token, validates the signature using our secret key, extracts the applicant's email and role (\`ROLE_APPLICANT\`), and sets the \`SecurityContextHolder\`.
3. **DispatcherServlet & Controller**: Spring's \`DispatcherServlet\` routes the payload to \`ApplicationController.applyJob(@Valid @RequestBody ApplicationRequestDto dto)\`. \`@Valid\` verifies non-empty job IDs and uploaded resume paths.
4. **Service & Transaction Boundary**: The controller calls \`ApplicationService.createApplication(dto)\`, which is marked \`@Transactional\`. It validates whether the job exists, verifies the user hasn't already applied (preventing duplicate applications), and creates an \`Application\` entity with status \`APPLIED\`.
5. **JPA & MySQL Persistence**: The \`ApplicationRepository.save(application)\` invokes Hibernate to generate the optimized \`INSERT INTO applications\` SQL statement.
6. **Response Serialization**: The service returns an \`ApplicationResponseDto\`, serialized into JSON with HTTP 201 Created status.`,
    sampleFollowUps: [
      'How do you handle custom exceptions like ResourceNotFoundException in Spring Boot?',
      'What is the difference between @Component, @Service, and @Repository annotations?',
      'How does Spring Boot auto-configuration work under the hood?',
    ],
  },
  {
    id: 'mysql-indexing-queries',
    title: 'MySQL Query Optimization, Indexing & Normalization',
    category: 'MySQL & DBMS',
    difficulty: 'Placement / Entry',
    description: 'Demonstrate deep understanding of relational schema modeling, indexing structures (B+ Tree), and query optimization.',
    question: 'How did you design the database schema for HireHub? If the job search query becomes slow with 500,000 job postings, how would you optimize it in MySQL?',
    keyEvaluationCriteria: [
      'Proper normalization (3NF) to eliminate redundancy in Users, Jobs, and Applications',
      'Composite B+ Tree indexes on frequently filtered columns (e.g. location, category, experienceLevel)',
      'Using EXPLAIN to analyze query execution plans and index lookups',
      'Pagination using LIMIT & OFFSET or Keyset pagination to prevent memory overhead',
    ],
    suggestedTwinAnswer: `For HireHub, I designed the schema following 3rd Normal Form (3NF) with well-defined foreign key relationships:
- \`users\` (id, email, password_hash, role, created_at)
- \`recruiters\` (id, user_id, company_name, website)
- \`jobs\` (id, recruiter_id, title, description, location, category, min_salary, max_salary, status, created_at)
- \`applications\` (id, job_id, applicant_id, resume_url, status, applied_at)

To optimize queries under 500k+ job listings:
1. **Composite Indexing**: Create composite indexes on columns frequently searched together:
\`CREATE INDEX idx_jobs_search ON jobs (category, location, status, created_at DESC);\`.
2. **Query Profiling with EXPLAIN**: Run \`EXPLAIN ANALYZE SELECT ...\` to confirm MySQL uses index range scans rather than full table scans (ALL).
3. **Efficient Pagination**: Rather than returning all records, implement Spring Data JPA pagination: \`Page<Job> findByCategoryAndLocation(String cat, String loc, Pageable pageable)\`.
4. **Select Specific Columns**: Use DTO projections to fetch only necessary fields instead of \`SELECT *\`, reducing I/O buffer pool usage.`,
    sampleFollowUps: [
      'What are ACID properties and how does MySQL InnoDB ensure Atomicity and Durability?',
      'What is the difference between Clustered Index and Non-Clustered Index in MySQL?',
      'How do you prevent SQL Injection in Spring Boot applications?',
    ],
  },
  {
    id: 'dsa-placement-coding',
    title: 'Data Structures, Algorithms & Placement Coding Strategy',
    category: 'DSA & Problem Solving',
    difficulty: 'Placement / Entry',
    description: 'Explain algorithmic approaches, time/space complexity trade-offs, and pattern recognition for placement rounds.',
    question: 'Given an array of integers representing job application timestamps, how would you find the maximum number of concurrent active applications within a 24-hour sliding window in optimal time?',
    keyEvaluationCriteria: [
      'Recognizing the Sliding Window / Two Pointer algorithmic pattern',
      'Sorting array if unordered -> O(N log N)',
      'Maintaining window pointers [left, right] -> O(N)',
      'Accurate Big-O time and space complexity explanation in Java',
    ],
    suggestedTwinAnswer: `This problem is an optimal candidate for the **Sliding Window / Two Pointers** pattern:

1. **Sorting**: If timestamps are not sorted, sort them in ascending order: \`Arrays.sort(timestamps)\` which takes O(N log N) time.
2. **Sliding Window Routine**: Maintain two pointers, \`left\` and \`right\`, initialized to 0, along with \`maxConcurrent = 0\`.
3. **Window Expansion & Contraction**:
   - Iterate \`right\` from 0 to N-1.
   - While \`timestamps[right] - timestamps[left] > 24 hours\` (in milliseconds/seconds), increment \`left++\` to shrink the window from the left.
   - Calculate current window size: \`currentConcurrent = right - left + 1\`.
   - Update \`maxConcurrent = Math.max(maxConcurrent, currentConcurrent)\`.
4. **Complexity**:
   - **Time Complexity**: O(N log N) for sorting + O(N) for linear two-pointer traversal -> **Total O(N log N)**.
   - **Space Complexity**: O(1) auxiliary space (or O(N) depending on sort implementation).`,
    sampleFollowUps: [
      'How would you solve the Two Sum problem in O(N) time using HashMap in Java?',
      'What is the time complexity of inserting into a Binary Search Tree in worst vs average case?',
      'Can you explain the difference between BFS and DFS with an example?',
    ],
  },
  {
    id: 'hr-placement-prep',
    title: 'HR & Behavioral: Why Java Backend Development & Why Hire You?',
    category: 'HR & Placement Prep',
    difficulty: 'Placement / Entry',
    description: 'Articulate passion for backend engineering, adaptability, teamwork, and readiness to deliver immediate value.',
    question: 'Tell me about yourself, why you chose Java Backend Development as your career goal, and what makes you a strong candidate for our software engineering team.',
    keyEvaluationCriteria: [
      'Clear, confident introduction matching Poovarasan M’s profile (B.E CSE, Tamil Nadu, India)',
      'Genuine passion for server-side engineering, performance, and databases',
      'Concrete proof of skills through HireHub Job Portal and 280+ DSA problem practice',
      'Eagerness to learn, collaborate, and adapt to production standards',
    ],
    suggestedTwinAnswer: `Hello! I am Poovarasan M, a final-year B.E Computer Science and Engineering student from Tamil Nadu, India.

I am deeply passionate about Java Backend Development because I love designing the core systems and data pipelines that power modern applications. While many focus on visual UI, I find real excitement in architecting robust REST APIs, writing optimized database queries, ensuring transaction integrity, and securing endpoints with Spring Security.

What makes me a strong candidate for your engineering team:
1. **Strong Core Foundation**: I have mastered Core Java, OOPs concepts, Collections, Multithreading, and MySQL database management.
2. **Hands-On Project Experience**: I engineered **HireHub Job Portal**, a full-stack platform with Spring Boot, Spring Security (JWT), MySQL, and 40+ REST endpoints with clean layered architecture.
3. **Proven Problem-Solving**: I have solved over 280+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks, giving me strong algorithmic thinking and debugging speed.
4. **Growth Mindset**: I am a fast learner, proactive team collaborator, and ready to contribute immediately to enterprise Java codebases.`,
    sampleFollowUps: [
      'Where do you see yourself in 3 to 5 years as a software engineer?',
      'Tell me about a challenging bug you encountered in HireHub and how you resolved it.',
      'How do you stay updated with emerging technologies in the Java ecosystem?',
    ],
  },
];

export const initialTwinSettings: TwinSettings = {
  personaMode: 'technical',
  creativityLevel: 0.7,
  autoSpeak: false,
  recruiterModeEnabled: true,
  publicKnowledgeOnly: false,
  customSystemPrompt: 'You are the verified Personal AI Career Twin of Poovarasan M, an aspiring Java Backend Developer and B.E Computer Science graduate from Tamil Nadu, India. You possess deep knowledge of Java, Spring Boot, MySQL, REST APIs, DSA, and the HireHub Job Portal project. You speak with high technical clarity, humility, and professional readiness for software engineering roles.',
  customFaqs: [
    {
      question: 'What are your core technical skills?',
      answer: 'Core Java, Spring Boot, MySQL, RESTful APIs, Hibernate/JPA, Spring Security & JWT, HTML/CSS/JavaScript, Data Structures & Algorithms, Git, Maven, Postman, and Docker basics.',
    },
    {
      question: 'Tell me about your flagship project.',
      answer: 'HireHub Job Portal is a recruitment management platform built with Java, Spring Boot, MySQL, and Spring Security (JWT) featuring 40+ REST endpoints, role-based access control, and indexed database search.',
    },
    {
      question: 'What roles are you looking for?',
      answer: 'Java Backend Developer, Junior Software Engineer, Associate Backend Engineer, or Full-Stack Java Developer roles across top tech companies, product startups, and campus placements.',
    },
  ],
};

export const sampleInitialMessages: ChatMessage[] = [];

// Dynamic AI Twin response generator grounded on Poovarasan M's actual career data
export function generateTwinResponse(userQuery: string, mode: 'technical' | 'recruiter' | 'interviewer' | 'mentor'): {
  text: string;
  citations: { type: 'project' | 'skill' | 'experience' | 'compensation' | 'dsa' | 'roadmap'; title: string; id?: string; tabTarget?: NavigationTab }[];
  codeSnippet?: { language: string; code: string };
} {
  const query = userQuery.toLowerCase().trim();

  // 1. What should I learn next?
  if (query.includes('learn next') || query.includes('what to learn') || query.includes('next step') || query.includes('study next')) {
    return {
      text: `Hi Poovarasan! Based on your target goal of becoming a **Java Backend Developer**, here is your personalized next learning trajectory:\n\n1. **Spring Security & OAuth2 / Refresh Tokens**:\n   You have mastered JWT authentication in HireHub. Next, implement refresh token rotation and OAuth2 Social Sign-In (Google/GitHub).\n\n2. **Microservices with Spring Cloud & Docker**:\n   Transition monolithic components into microservices using Spring Cloud Eureka (Service Discovery), Spring Cloud Gateway, and OpenFeign. Containerize with Docker and docker-compose.\n\n3. **Low-Level System Design (LLD)**:\n   Practice classic OOPs design problems (Parking Lot System, Elevator System, Rate Limiter) using SOLID principles and Design Patterns (Factory, Builder, Observer, Strategy).\n\n4. **Advanced Redis Caching & Messaging**:\n   Add Redis caching for frequent database queries and explore RabbitMQ/Kafka for asynchronous email and notification processing.`,
      citations: [
        { type: 'roadmap', title: 'Learning Roadmap (7 Milestones)', tabTarget: 'roadmap' },
        { type: 'skill', title: 'Microservices & DevOps Skills', id: 'devops_tools', tabTarget: 'skills' },
      ],
      codeSnippet: {
        language: 'dockerfile',
        code: `# Recommended Multi-Stage Dockerfile for Spring Boot
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

FROM eclipse-temurin:17-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`,
      },
    };
  }

  // 2. Analyze Java skills
  if (query.includes('java skill') || query.includes('analyze my java') || (query.includes('java') && (query.includes('skill') || query.includes('level') || query.includes('analyze') || query.includes('improve')))) {
    return {
      text: `Here is a comprehensive analysis of your **Java & Backend Development Skills**:\n\n• **Core Java (95% Mastery)**:\n  - **OOPs Principles**: Strong application of Encapsulation, Polymorphism, and Abstraction demonstrated in your HireHub project.\n  - **Collections Framework**: Deep knowledge of \`HashMap\` internal hashing & collision resolution, \`ArrayList\`, \`PriorityQueue\`, and \`TreeSet\`.\n  - **Exception Handling**: Robust exception hierarchies with custom unchecked exceptions and global controller advice handlers.\n  - **Java 8+ Features**: Proficient with Streams API, Lambda expressions, and Optional class.\n\n• **Spring Boot Framework (92% Mastery)**:\n  - Clean layered architecture (\`@RestController\` -> \`@Service\` -> \`@Repository\` -> DTOs).\n  - Spring Data JPA, Hibernate entity mappings, and pagination.\n  - Stateless JWT authentication filter chains with Spring Security.\n\n• **Recommendations to Elevate to 100%**:\n  1. Revise concurrency utilities in \`java.util.concurrent\` (ExecutorService, CountDownLatch, ReentrantLock).\n  2. Practice explaining JVM memory architecture (Heap vs Stack, Metaspace, Garbage Collection algorithms like G1GC).`,
      citations: [
        { type: 'skill', title: 'Core Java Skill Category (95%)', id: 'core_java', tabTarget: 'skills' },
        { type: 'skill', title: 'Spring Boot REST Framework (92%)', id: 'frameworks', tabTarget: 'skills' },
        { type: 'roadmap', title: 'Core Java Mastery Milestone', tabTarget: 'roadmap' },
      ],
      codeSnippet: {
        language: 'java',
        code: `// Sample Java 8 Streams Pipeline in HireHub
List<JobResponseDto> activeJobs = jobRepository.findAll().stream()
    .filter(job -> job.getStatus() == JobStatus.ACTIVE)
    .filter(job -> job.getExperienceRequired() <= applicantExperience)
    .sorted(Comparator.comparing(JobListing::getCreatedAt).reversed())
    .map(jobMapper::toResponseDto)
    .collect(Collectors.toList());`,
      },
    };
  }

  // 3. How to improve DSA
  if (query.includes('improve my dsa') || query.includes('dsa') || query.includes('data structure') || query.includes('algorithm') || query.includes('leetcode')) {
    return {
      text: `You have an impressive track record of **280+ solved DSA problems** across LeetCode and GeeksforGeeks! To maximize your placement performance for product companies and technical assessments, follow this recommended topic progression:\n\n1. **Arrays & Strings** (95% Completed):\n   Two Pointers, Sliding Window, Prefix Sums, Kadane's Algorithm.\n\n2. **Linked Lists** (100% Completed):\n   Reversal, Floyd's Cycle Detection (Fast/Slow Pointers), Merge Sorted Lists.\n\n3. **Stacks & Queues** (90% Completed):\n   Monotonic Stack (Next Greater Element), Queue using Stacks, LRU Cache.\n\n4. **Binary Search** (92% Completed):\n   Search in Rotated Sorted Array, Finding Peak Element, Binary Search on Answer Space.\n\n5. **Trees & Binary Search Trees (BST)** (90% Completed):\n   Inorder/Preorder/Postorder traversals, Lowest Common Ancestor (LCA), Diameter of Tree, Valid BST.\n\n6. **Graphs & Dynamic Programming (Priority Focus)**:\n   - **Graphs**: BFS/DFS Matrix traversal (Number of Islands, Rotting Oranges), Dijkstra's Algorithm.\n   - **Dynamic Programming**: 0/1 Knapsack, Longest Common Subsequence (LCS), Coin Change, Grid DP.\n\nTarget solving **20 more Medium/Hard problems in DP & Graphs** before placement season begins!`,
      citations: [
        { type: 'dsa', title: 'DSA Tracker (280+ Problems)', tabTarget: 'dsa' },
        { type: 'roadmap', title: 'Placement DSA Sprint Milestone', tabTarget: 'roadmap' },
      ],
    };
  }

  // 4. Placement Preparation Plan
  if (query.includes('placement preparation plan') || query.includes('placement plan') || query.includes('daily plan') || query.includes('schedule') || query.includes('placement')) {
    return {
      text: `Here is a structured **Daily Placement Preparation Plan** tailored for Poovarasan M:\n\n📅 **Daily Routine (3 - 4 Hours)**:\n\n• 🌅 **Morning: DSA & Problem Solving (90 Mins)**\n  - Solve 2 LeetCode Medium problems (Focus on Sliding Window, Trees, or Graphs).\n  - Implement solutions in clean Java with time & space complexity analysis.\n\n• ☀️ **Afternoon: Core Java & Spring Boot Revision (60 Mins)**\n  - Revise OOPs concepts, Java 8 Streams, Multithreading, and Exception Handling.\n  - Review Spring annotations (\`@Component\`, \`@Service\`, \`@Transactional\`, \`@RestControllerAdvice\`).\n\n• 🌆 **Evening: Database & SQL Query Practice (45 Mins)**\n  - Practice complex SQL queries (2nd highest salary, self-joins, aggregate functions with GROUP BY/HAVING).\n  - Revise MySQL indexing and 3NF normalization rules.\n\n• 🌙 **Night: Interview Simulation & Project Defense (45 Mins)**\n  - Walk through HireHub Job Portal architecture and code design choices.\n  - Practice HR behavioral questions using the STAR framework.`,
      citations: [
        { type: 'roadmap', title: 'Placement Roadmap', tabTarget: 'roadmap' },
        { type: 'project', title: 'HireHub Job Portal', id: 'hirehub-job-portal', tabTarget: 'projects' },
      ],
    };
  }

  // 5. What projects should I build?
  if (query.includes('project') || query.includes('what projects') || query.includes('build') || query.includes('portfolio')) {
    return {
      text: `Your flagship project **HireHub Job Portal** is already a standout demonstration of enterprise Java backend engineering. To further strengthen your portfolio for Tier-1 product companies, here are high-impact projects you can build:\n\n1. **HireHub Job Portal (Current Flagship - Spring Boot + MySQL)**:\n   - 40+ REST APIs, JWT Role-Based Security (Admin/Recruiter/Applicant), and indexed MySQL queries (<25ms latency).\n\n2. **CloudBank - Transaction & Fund Transfer Microservice**:\n   - ACID-compliant banking backend with \`@Transactional\` isolation levels and pessimistic locking to avoid race conditions during concurrent balance withdrawals.\n\n3. **Event-Driven Notification Service (Spring Boot + Kafka / RabbitMQ)**:\n   - Asynchronous notification engine publishing application status alerts and email triggers with dead-letter queue recovery.\n\n4. **PlacementPrep DSA Engine & Visualizer**:\n   - An interactive Java dashboard with algorithmic complexity benchmarking and spaced repetition tracking.`,
      citations: [
        { type: 'project', title: 'HireHub Job Portal Details', id: 'hirehub-job-portal', tabTarget: 'projects' },
        { type: 'project', title: 'View All Projects', tabTarget: 'projects' },
      ],
      codeSnippet: {
        language: 'java',
        code: `// Sample Transaction Isolation in CloudBank Microservice
@Service
public class TransferService {

    @Transactional(isolation = Isolation.SERIALIZABLE, propagation = Propagation.REQUIRED)
    public TransactionReceipt executeFundTransfer(Long fromAccountId, Long toAccountId, BigDecimal amount) {
        Account source = accountRepository.findByIdWithPessimisticLock(fromAccountId)
            .orElseThrow(() -> new AccountNotFoundException("Sender account not found"));
        source.debit(amount);
        
        Account destination = accountRepository.findByIdWithPessimisticLock(toAccountId)
            .orElseThrow(() -> new AccountNotFoundException("Recipient account not found"));
        destination.credit(amount);
        
        return receiptRepository.save(new TransactionReceipt(source, destination, amount));
    }
}`,
      },
    };
  }

  // 6. Analyze career readiness
  if (query.includes('career readiness') || query.includes('readiness') || query.includes('profile analysis') || query.includes('analyze my profile') || query.includes('evaluate')) {
    return {
      text: `Here is your **Personal Career Readiness Assessment** for Java Backend Developer roles:\n\n📊 **Overall Alignment Score: 92.5% (High Placement Match)**\n\n• **Candidate Snapshot**:\n  - **Name**: Poovarasan M\n  - **Degree**: B.E Computer Science and Engineering (8.4 CGPA)\n  - **Career Target**: Java Backend Developer\n  - **Location**: Tamil Nadu, India\n\n• **Competency Breakdown**:\n  - **Java & Spring Boot**: 92% (High proficiency in REST, JPA, Spring Security, JWT)\n  - **DSA & Problem Solving**: 88% (280+ solved on LeetCode/GFG, 18-day active streak)\n  - **MySQL & Database Engineering**: 90% (Schema design, composite indexing, <25ms query latency)\n  - **Flagship Project**: HireHub Job Portal (40+ REST endpoints, RBAC security)\n\n• **Target Placement Opportunities**:\n  - **Zoho Corporation**: 96% Match (Core Java, OOPs & Problem Solving)\n  - **Cognizant (CTS)**: 94% Match (Spring Boot & Backend APIs)\n  - **TCS Digital**: 93% Match (Java, DSA & Database)\n  - **Freshworks**: 91% Match (REST APIs, Microservices basics)\n\n✨ **Verdict**: You are fully placement ready! Focus on practicing mock interviews and refining Graph/DP algorithms.`,
      citations: [
        { type: 'compensation', title: 'Career Profile & Education', tabTarget: 'profile' },
        { type: 'dsa', title: 'DSA Tracker', tabTarget: 'dsa' },
        { type: 'project', title: 'HireHub Project', id: 'hirehub-job-portal', tabTarget: 'projects' },
      ],
    };
  }

  // Default intelligent response matching persona mode
  if (mode === 'recruiter') {
    return {
      text: `Hello! Poovarasan M is a final-year B.E Computer Science and Engineering student from Tamil Nadu, India, seeking **Java Backend Developer** and Software Engineer opportunities.\n\nHe has built production-grade backends like the **HireHub Job Portal** using Spring Boot & MySQL, solved **280+ DSA problems**, and possesses strong foundations in Core Java, OOPs, DBMS, and REST APIs. Would you like to view his projects, skills matrix, or download his resume dossier?`,
      citations: [
        { type: 'project', title: 'View HireHub Job Portal', id: 'hirehub-job-portal', tabTarget: 'projects' },
        { type: 'skill', title: 'View Skills Matrix', tabTarget: 'skills' },
      ],
    };
  }

  if (mode === 'interviewer') {
    return {
      text: `Welcome to the Mock Technical Interview! I am ready to test your knowledge across Core Java, Spring Boot, MySQL, and Data Structures.\n\nLet's start with a foundational question:\n\n**"Can you explain the internal working of Java HashMap, how hashing works during \`put()\` and \`get()\`, and how hash collisions are resolved in Java 8+?"**\n\nTake your time to explain, or ask me for hints!`,
      citations: [
        { type: 'skill', title: 'Core Java Skills Matrix', id: 'core_java', tabTarget: 'skills' },
        { type: 'roadmap', title: 'Mock Interview Roadmap', tabTarget: 'roadmap' },
      ],
    };
  }

  if (mode === 'mentor') {
    return {
      text: `Hello Poovarasan! As your Career Mentor, I am here to guide your learning and placement journey.\n\nWith your strong background in Java, Spring Boot, MySQL, and 280+ solved DSA problems, you are on a high-growth trajectory. You can ask me to create customized study schedules, review your HireHub project architecture, or assess your readiness for upcoming campus placement drives!`,
      citations: [
        { type: 'roadmap', title: 'Career Roadmap', tabTarget: 'roadmap' },
        { type: 'project', title: 'Projects Portfolio', tabTarget: 'projects' },
      ],
    };
  }

  return {
    text: `Thanks for asking! Poovarasan M is an aspiring Java Backend Developer with a B.E in Computer Science and Engineering from Tamil Nadu, India. He specializes in Java, Spring Boot, MySQL, RESTful APIs, and Data Structures & Algorithms.\n\nHis flagship project is the **HireHub Job Portal** (Spring Boot + MySQL + JWT). You can ask me technical questions about Java/Spring Boot, explore his 280+ solved DSA questions, or review his placement roadmap!`,
    citations: [
      { type: 'project', title: 'HireHub Job Portal', id: 'hirehub-job-portal', tabTarget: 'projects' },
      { type: 'skill', title: 'Core Java & Spring Boot Skills', tabTarget: 'skills' },
      { type: 'dsa', title: 'DSA Progress (280+ Solved)', tabTarget: 'dsa' },
    ],
  };
}

export const initialResumeData: ResumeData = {
  name: 'Poovarasan M',
  headline: 'Java Backend Developer | Spring Boot, MySQL & REST APIs',
  email: 'poovarasan.dev@example.com',
  phone: '+91 98765 43210',
  location: 'Tamil Nadu, India',
  githubUrl: 'https://github.com/poovarasan',
  linkedinUrl: 'https://linkedin.com/in/poovarasan-dev',
  careerGoal: 'Java Backend Developer',
  summary:
    'Final-year Computer Science Engineering student with strong fundamentals in Java, Spring Boot, MySQL, and Data Structures & Algorithms. Experienced in developing secure RESTful backend services, designing relational database schemas, and implementing role-based authentication through projects like HireHub Job Portal. Seeking an entry-level Java Backend Developer role to build reliable, scalable backend systems.',
  skills: {
    programming: 'Java (OOPs, Collections, Streams API, Multithreading), JavaScript',
    backend: 'Spring Boot, Spring MVC, Spring Data JPA, Hibernate ORM, Spring Security (JWT)',
    database: 'MySQL, Relational Schema Design, Normalization (1NF-3NF), Indexing, ACID Transactions',
    apiArchitecture: 'RESTful APIs, DTO Pattern, JSON, Postman Automated Testing, Swagger / OpenAPI',
    dsaCsCore: 'Data Structures & Algorithms (280+ Solved), DBMS, Operating Systems, Computer Networks',
    webFrontend: 'HTML5, CSS3, JavaScript, Responsive Web Design',
    toolsDevOps: 'Git, GitHub, Maven, Docker Basics, Linux Shell, JUnit 5, Mockito',
  },
  projects: [
    {
      id: 'hirehub-job-portal',
      title: 'HireHub - Job Portal Web Application',
      technologies: 'Java, Spring Boot, Spring Data JPA, Spring Security, JWT, MySQL, REST APIs, HTML/CSS/JS',
      bullets: [
        'Developed an end-to-end job portal backend and web interface enabling candidates to search and apply for jobs while allowing recruiters to manage postings and review applicants.',
        'Implemented stateless user authentication and role-based access control (Admin, Recruiter, Applicant) using Spring Security and JWT tokens.',
        'Designed normalized MySQL relational database schemas and mapped entities using Spring Data JPA with indexing for efficient query execution.',
        'Built multipart file upload handlers for resume submissions with server-side validation and structured application status workflows.',
        'Constructed RESTful API endpoints following DTO patterns and validated service layer logic with JUnit and Postman.',
      ],
      link: 'https://github.com/poovarasan/hirehub-job-portal',
    },
    {
      id: 'cloudbank-microservice',
      title: 'CloudBank - Banking & Transaction Service',
      technologies: 'Java, Spring Boot, Spring Data JPA, MySQL, REST APIs',
      bullets: [
        'Built a transactional banking service supporting account creation, balance checks, and fund transfers adhering to ACID properties.',
        'Applied database transaction management with pessimistic locking to handle concurrent fund transfers and prevent race conditions.',
        'Implemented centralized exception handling with standardized API response structures and audit logging for transaction records.',
      ],
      link: 'https://github.com/poovarasan/cloudbank-transaction-service',
    },
    {
      id: 'placementprep-dsa',
      title: 'PlacementPrep - Technical Problem Solving & DSA',
      technologies: 'Java, Data Structures & Algorithms, LeetCode, GeeksforGeeks',
      bullets: [
        'Solved 280+ coding problems in Java across Arrays, Strings, Linked Lists, Trees, Binary Search, Graphs, and Dynamic Programming.',
        'Practiced algorithmic time and space complexity optimization and core Computer Science problem-solving patterns.',
      ],
      link: 'https://github.com/poovarasan/placementprep-dsa',
    },
  ],
  education: {
    degree: 'Bachelor of Engineering (B.E.) - Computer Science and Engineering',
    institution: 'Anna University Affiliated Engineering College',
    location: 'Tamil Nadu, India',
    period: '2021 - 2025',
    grade: '8.4 CGPA',
    coursework: 'Data Structures & Algorithms (DSA), Object-Oriented Programming in Java, Database Management Systems (DBMS), Operating Systems, Computer Networks, Software Engineering',
  },
  achievements: [
    'Solved 280+ Data Structures & Algorithms challenges in Java on LeetCode and GeeksforGeeks.',
    'Developed full-stack backend architecture for HireHub Job Portal with 40+ REST API endpoints.',
    'Finalist in College Technical Symposium Coding & Algorithm Challenge.',
  ],
};

