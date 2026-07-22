import { JobOpening } from '../types';

export const INITIAL_JOB_OPENINGS: JobOpening[] = [
  {
    id: 'JOB-SPRING-01',
    company: 'Netflix',
    title: 'Spring Boot Cloud Architect',
    salary: 185000,
    location: 'Remote / Los Gatos, CA',
    jobType: 'FULL_TIME',
    skills: ['Spring Boot', 'Spring Cloud', 'Java 21', 'Microservices', 'Kafka'],
    description: 'Design and deploy scalable Spring Boot streaming controllers that handle millions of real-time film queries. Refactor service discovery with Netflix Eureka and secure REST endpoints using JWT filters.',
    experienceLevel: 'Senior'
  },
  {
    id: 'JOB-JVM-02',
    company: 'Google',
    title: 'Senior Engineer, JVM Performance',
    salary: 175000,
    location: 'Mountain View, CA',
    jobType: 'FULL_TIME',
    skills: ['Java', 'JVM Internals', 'Garbage Collection', 'Concurrency'],
    description: 'Tune high-throughput garbage collectors (ZGC/G1GC) for ultra-low latency Java applications. Profile thread dumps, analyze CPU memory leaks, and optimize multi-threaded locks in Java concurrency.',
    experienceLevel: 'Senior'
  },
  {
    id: 'JOB-STRIPE-03',
    company: 'Stripe',
    title: 'Java Platform Security Engineer',
    salary: 155000,
    location: 'San Francisco, CA / Remote',
    jobType: 'FULL_TIME',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'JDBC'],
    description: 'Implement secure Spring Boot REST gateways. Audit Hibernate query templates to block SQL injection and use spring-security filters to prevent credential stuffing across core billing pipelines.',
    experienceLevel: 'Mid'
  },
  {
    id: 'JOB-ADOBE-04',
    company: 'Adobe',
    title: 'Full Stack Java Intern',
    salary: 95000,
    location: 'San Jose, CA',
    jobType: 'INTERNSHIP',
    skills: ['Java', 'Spring Boot', 'React', 'REST APIs', 'SQL'],
    description: 'Collaborate with senior developers to construct high-contrast recruiter panels. Write clean Spring Boot controller mappings and map them to responsive React interfaces with neat transition effects.',
    experienceLevel: 'Entry'
  },
  {
    id: 'JOB-ORACLE-05',
    company: 'Oracle',
    title: 'JDBC Core Driver Developer',
    salary: 125000,
    location: 'Austin, TX',
    jobType: 'FULL_TIME',
    skills: ['Java', 'JDBC', 'SQL', 'Multi-threading'],
    description: 'Improve transactional efficiency inside enterprise JDBC database connectors. Craft connection pool algorithms, write raw JDBC prepared statements, and test manual transaction rollbacks.',
    experienceLevel: 'Mid'
  }
];
