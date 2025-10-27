import type { ParsedResumeFields } from '../../types/resume-parser';

/**
 * Extract structured fields from resume text using regex patterns
 */
export class ResumeFieldExtractor {
  private text: string;

  constructor(text: string) {
    this.text = text;
  }

  /**
   * Extract email address from text
   */
  extractEmail(): string | undefined {
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
    const match = this.text.match(emailRegex);
    return match ? match[0] : undefined;
  }

  /**
   * Extract phone number from text
   */
  extractPhone(): string | undefined {
    const phoneRegex = /(\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/;
    const match = this.text.match(phoneRegex);
    return match ? match[0] : undefined;
  }

  /**
   * Extract name (assumes name is in the first few lines)
   */
  extractName(): string | undefined {
    const lines = this.text.split('\n').filter(line => line.trim().length > 0);
    
    // Look for name in first 5 lines
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i].trim();
      
      // Skip lines that look like headers or contact info
      if (line.toLowerCase().includes('resume') || 
          line.toLowerCase().includes('curriculum vitae') ||
          line.includes('@') ||
          /\d{3}[-.\s]?\d{3}[-.\s]?\d{4}/.test(line)) {
        continue;
      }
      
      // Name should be 2-4 words, each capitalized
      const words = line.split(/\s+/);
      if (words.length >= 2 && words.length <= 4) {
        const isLikelyName = words.every(word => 
          word.length > 1 && /^[A-Z][a-z]+/.test(word)
        );
        if (isLikelyName) {
          return line;
        }
      }
    }
    
    return undefined;
  }

  /**
   * Extract skills from text
   */
  extractSkills(): string[] {
    const skills: string[] = [];
    const skillKeywords = [
      'skills', 'technical skills', 'core competencies', 'expertise',
      'technologies', 'tools', 'programming languages'
    ];
    
    // Common technical skills to look for
    const commonSkills = [
      'JavaScript', 'TypeScript', 'Python', 'Java', 'C\\+\\+', 'C#', 'Ruby', 'PHP', 'Swift', 'Kotlin',
      'React', 'Angular', 'Vue', 'Node\\.js', 'Express', 'Django', 'Flask', 'Spring',
      'HTML', 'CSS', 'SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis',
      'AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'Git', 'CI/CD',
      'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Scikit-learn',
      'REST API', 'GraphQL', 'Microservices', 'Agile', 'Scrum'
    ];

    // Find skills section
    const lowerText = this.text.toLowerCase();
    let skillsSection = '';
    
    for (const keyword of skillKeywords) {
      const index = lowerText.indexOf(keyword);
      if (index !== -1) {
        // Extract text after the keyword until next section
        const afterKeyword = this.text.substring(index);
        const nextSectionMatch = afterKeyword.match(/\n\n[A-Z][A-Za-z\s]+\n/);
        skillsSection = nextSectionMatch 
          ? afterKeyword.substring(0, nextSectionMatch.index)
          : afterKeyword.substring(0, 500);
        break;
      }
    }

    // Extract skills using regex
    for (const skill of commonSkills) {
      const regex = new RegExp(`\\b${skill}\\b`, 'gi');
      if (regex.test(skillsSection || this.text)) {
        const match = (skillsSection || this.text).match(regex);
        if (match && !skills.includes(match[0])) {
          skills.push(match[0]);
        }
      }
    }

    return skills;
  }

  /**
   * Extract education information
   */
  extractEducation(): string[] {
    const education: string[] = [];
    const educationKeywords = ['education', 'academic', 'qualification'];
    const degreeKeywords = [
      'Bachelor', 'Master', 'PhD', 'B\\.S\\.', 'M\\.S\\.', 'B\\.A\\.', 'M\\.A\\.',
      'B\\.Tech', 'M\\.Tech', 'MBA', 'Diploma'
    ];

    const lowerText = this.text.toLowerCase();
    let educationSection = '';

    // Find education section
    for (const keyword of educationKeywords) {
      const index = lowerText.indexOf(keyword);
      if (index !== -1) {
        const afterKeyword = this.text.substring(index);
        const nextSectionMatch = afterKeyword.match(/\n\n[A-Z][A-Za-z\s]+\n/);
        educationSection = nextSectionMatch
          ? afterKeyword.substring(0, nextSectionMatch.index)
          : afterKeyword.substring(0, 500);
        break;
      }
    }

    // Extract degree information
    const lines = (educationSection || this.text).split('\n');
    for (const line of lines) {
      for (const degree of degreeKeywords) {
        const regex = new RegExp(`\\b${degree}`, 'i');
        if (regex.test(line) && line.trim().length > 10) {
          education.push(line.trim());
          break;
        }
      }
    }

    return education;
  }

  /**
   * Extract work experience
   */
  extractWorkExperience(): string[] {
    const experience: string[] = [];
    const experienceKeywords = [
      'experience', 'work history', 'employment', 'professional experience'
    ];

    const lowerText = this.text.toLowerCase();
    let experienceSection = '';

    // Find experience section
    for (const keyword of experienceKeywords) {
      const index = lowerText.indexOf(keyword);
      if (index !== -1) {
        const afterKeyword = this.text.substring(index);
        const nextSectionMatch = afterKeyword.match(/\n\n[A-Z][A-Za-z\s]+\n/);
        experienceSection = nextSectionMatch
          ? afterKeyword.substring(0, nextSectionMatch.index)
          : afterKeyword.substring(0, 1000);
        break;
      }
    }

    // Extract job entries (look for date patterns and company names)
    const lines = (experienceSection || '').split('\n');
    let currentEntry = '';

    for (const line of lines) {
      const trimmedLine = line.trim();
      
      // Date pattern (e.g., "2020-2023", "Jan 2020 - Present")
      const hasDate = /\d{4}|\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/i.test(trimmedLine);
      
      if (hasDate && trimmedLine.length > 10) {
        if (currentEntry) {
          experience.push(currentEntry.trim());
        }
        currentEntry = trimmedLine;
      } else if (currentEntry && trimmedLine.length > 0) {
        currentEntry += ' ' + trimmedLine;
      }
    }

    if (currentEntry) {
      experience.push(currentEntry.trim());
    }

    return experience.slice(0, 10); // Limit to 10 entries
  }

  /**
   * Extract all fields
   */
  extractAllFields(): ParsedResumeFields {
    return {
      name: this.extractName(),
      email: this.extractEmail(),
      phone: this.extractPhone(),
      skills: this.extractSkills(),
      education: this.extractEducation(),
      workExperience: this.extractWorkExperience(),
    };
  }
}

/**
 * Calculate text statistics
 */
export function calculateTextStats(text: string) {
  const words = text.split(/\s+/).filter(word => word.length > 0);
  const characters = text.replace(/\s/g, '').length;

  return {
    wordCount: words.length,
    characterCount: characters,
  };
}
