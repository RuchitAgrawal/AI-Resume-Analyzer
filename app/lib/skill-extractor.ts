/**
 * Skill Extraction and Text Preprocessing Utilities
 * Supports both predefined skill lists and dynamic extraction
 */

// Comprehensive list of technical and soft skills
const TECHNICAL_SKILLS = [
  // Programming Languages
  'JavaScript', 'TypeScript', 'Python', 'Java', 'C++', 'C#', 'Ruby', 'PHP', 
  'Swift', 'Kotlin', 'Go', 'Rust', 'Scala', 'R', 'MATLAB', 'Perl', 'Dart',
  
  // Frontend
  'React', 'Angular', 'Vue', 'Vue.js', 'Svelte', 'Next.js', 'Nuxt.js', 
  'HTML', 'HTML5', 'CSS', 'CSS3', 'Sass', 'SCSS', 'Less', 'Tailwind', 
  'Bootstrap', 'Material-UI', 'Chakra UI', 'Redux', 'MobX', 'Webpack', 'Vite',
  
  // Backend
  'Node.js', 'Express', 'Express.js', 'Django', 'Flask', 'FastAPI', 'Spring', 
  'Spring Boot', 'ASP.NET', '.NET', 'Ruby on Rails', 'Laravel', 'Symfony',
  
  // Databases
  'SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'Cassandra', 'DynamoDB',
  'Oracle', 'SQLite', 'MariaDB', 'Elasticsearch', 'Neo4j', 'CouchDB',
  
  // Cloud & DevOps
  'AWS', 'Azure', 'GCP', 'Google Cloud', 'Docker', 'Kubernetes', 'Jenkins',
  'CI/CD', 'GitLab', 'GitHub Actions', 'Terraform', 'Ansible', 'Chef', 'Puppet',
  
  // Version Control
  'Git', 'GitHub', 'GitLab', 'Bitbucket', 'SVN',
  
  // AI/ML
  'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Keras',
  'Scikit-learn', 'NLP', 'Computer Vision', 'Neural Networks', 'AI',
  
  // Data Science
  'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter', 'Data Analysis',
  'Data Visualization', 'Statistics', 'Big Data', 'Hadoop', 'Spark',
  
  // Mobile
  'React Native', 'Flutter', 'iOS', 'Android', 'Xamarin', 'Ionic',
  
  // APIs & Architecture
  'REST', 'REST API', 'RESTful', 'GraphQL', 'gRPC', 'Microservices',
  'API', 'WebSocket', 'SOAP',
  
  // Testing
  'Jest', 'Mocha', 'Chai', 'Cypress', 'Selenium', 'JUnit', 'PyTest',
  'Unit Testing', 'Integration Testing', 'E2E Testing', 'TDD', 'BDD',
  
  // Other Tools
  'Linux', 'Unix', 'Bash', 'Shell Scripting', 'Nginx', 'Apache',
  'Agile', 'Scrum', 'Kanban', 'JIRA', 'Confluence',
];

const SOFT_SKILLS = [
  'Communication', 'Leadership', 'Teamwork', 'Problem Solving', 'Critical Thinking',
  'Time Management', 'Adaptability', 'Creativity', 'Collaboration', 'Analytical',
  'Project Management', 'Presentation', 'Negotiation', 'Conflict Resolution',
  'Decision Making', 'Emotional Intelligence', 'Mentoring', 'Coaching',
  'Strategic Planning', 'Organizational', 'Detail-Oriented', 'Self-Motivated',
];

const ALL_SKILLS = [...TECHNICAL_SKILLS, ...SOFT_SKILLS];

// Common stopwords to remove during preprocessing
const STOPWORDS = new Set([
  'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'for', 'from', 'has', 'he',
  'in', 'is', 'it', 'its', 'of', 'on', 'that', 'the', 'to', 'was', 'will', 'with',
  'the', 'this', 'but', 'they', 'have', 'had', 'what', 'when', 'where', 'who',
  'which', 'why', 'how', 'all', 'each', 'every', 'both', 'few', 'more', 'most',
  'other', 'some', 'such', 'no', 'nor', 'not', 'only', 'own', 'same', 'so',
  'than', 'too', 'very', 'can', 'will', 'just', 'should', 'now',
]);

/**
 * Text Preprocessor class
 */
export class TextPreprocessor {
  /**
   * Convert text to lowercase
   */
  static lowercase(text: string): string {
    return text.toLowerCase();
  }

  /**
   * Remove special characters but keep alphanumeric and spaces
   */
  static removeSpecialChars(text: string): string {
    return text.replace(/[^a-zA-Z0-9\s\-\+\.#]/g, ' ');
  }

  /**
   * Tokenize text into words
   */
  static tokenize(text: string): string[] {
    return text
      .split(/\s+/)
      .filter(token => token.length > 0);
  }

  /**
   * Remove stopwords from tokens
   */
  static removeStopwords(tokens: string[]): string[] {
    return tokens.filter(token => !STOPWORDS.has(token.toLowerCase()));
  }

  /**
   * Full preprocessing pipeline
   */
  static preprocess(text: string): string[] {
    const lower = this.lowercase(text);
    const cleaned = this.removeSpecialChars(lower);
    const tokens = this.tokenize(cleaned);
    return this.removeStopwords(tokens);
  }

  /**
   * Extract n-grams (phrases) from text
   */
  static extractNGrams(tokens: string[], n: number = 2): string[] {
    const ngrams: string[] = [];
    for (let i = 0; i <= tokens.length - n; i++) {
      ngrams.push(tokens.slice(i, i + n).join(' '));
    }
    return ngrams;
  }
}

/**
 * Skill Extractor class
 */
export class SkillExtractor {
  private skillList: string[];
  private caseSensitive: boolean;

  constructor(customSkills?: string[], caseSensitive: boolean = false) {
    this.skillList = customSkills || ALL_SKILLS;
    this.caseSensitive = caseSensitive;
  }

  /**
   * Extract skills from text using predefined skill list
   */
  extractFromText(text: string): string[] {
    const foundSkills = new Set<string>();
    
    // Normalize text for comparison
    const normalizedText = this.caseSensitive ? text : text.toLowerCase();
    
    // Check each skill in the list
    for (const skill of this.skillList) {
      const normalizedSkill = this.caseSensitive ? skill : skill.toLowerCase();
      
      // Use word boundary regex to match whole words/phrases
      const regex = new RegExp(`\\b${this.escapeRegex(normalizedSkill)}\\b`, 'gi');
      
      if (regex.test(normalizedText)) {
        foundSkills.add(skill); // Add original casing
      }
    }
    
    return Array.from(foundSkills);
  }

  /**
   * Extract skills from preprocessed tokens
   */
  extractFromTokens(tokens: string[]): string[] {
    const foundSkills = new Set<string>();
    
    // Check unigrams (single words)
    for (const token of tokens) {
      const normalizedToken = this.caseSensitive ? token : token.toLowerCase();
      
      for (const skill of this.skillList) {
        const normalizedSkill = this.caseSensitive ? skill : skill.toLowerCase();
        
        if (normalizedToken === normalizedSkill) {
          foundSkills.add(skill);
        }
      }
    }
    
    // Check bigrams and trigrams for multi-word skills
    const bigrams = TextPreprocessor.extractNGrams(tokens, 2);
    const trigrams = TextPreprocessor.extractNGrams(tokens, 3);
    
    for (const ngram of [...bigrams, ...trigrams]) {
      const normalizedNgram = this.caseSensitive ? ngram : ngram.toLowerCase();
      
      for (const skill of this.skillList) {
        const normalizedSkill = this.caseSensitive ? skill : skill.toLowerCase();
        
        if (normalizedNgram === normalizedSkill) {
          foundSkills.add(skill);
        }
      }
    }
    
    return Array.from(foundSkills);
  }

  /**
   * Extract keywords from job description
   * More aggressive extraction for JD to capture requirements
   */
  extractKeywordsFromJD(jobDescription: string): string[] {
    // Extract skills using standard method
    const skills = this.extractFromText(jobDescription);
    
    // Also extract important nouns and phrases
    const tokens = TextPreprocessor.preprocess(jobDescription);
    const additionalKeywords = this.extractImportantTerms(tokens);
    
    // Combine and deduplicate
    const allKeywords = new Set([...skills, ...additionalKeywords]);
    
    return Array.from(allKeywords);
  }

  /**
   * Extract important terms (nouns, technical terms)
   */
  private extractImportantTerms(tokens: string[]): string[] {
    const important: string[] = [];
    
    // Look for capitalized words (likely important terms)
    // Look for words with numbers (versions, etc.)
    // Look for hyphenated terms
    for (const token of tokens) {
      if (
        token.length > 3 && 
        (
          /^[A-Z]/.test(token) || // Starts with capital
          /\d/.test(token) ||      // Contains number
          /-/.test(token)          // Contains hyphen
        )
      ) {
        important.push(token);
      }
    }
    
    return important;
  }

  /**
   * Escape special regex characters
   */
  private escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  /**
   * Get all available skills
   */
  getAvailableSkills(): string[] {
    return [...this.skillList];
  }

  /**
   * Add custom skills to the list
   */
  addSkills(skills: string[]): void {
    this.skillList = [...this.skillList, ...skills];
  }
}

/**
 * Factory function to create skill extractor with default skills
 */
export function createSkillExtractor(customSkills?: string[]): SkillExtractor {
  return new SkillExtractor(customSkills);
}

/**
 * Quick function to extract skills from text
 */
export function extractSkills(text: string, customSkills?: string[]): string[] {
  const extractor = createSkillExtractor(customSkills);
  return extractor.extractFromText(text);
}

/**
 * Export skill lists for external use
 */
export { TECHNICAL_SKILLS, SOFT_SKILLS, ALL_SKILLS };
