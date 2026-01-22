
export interface Article {
  id: string;
  category: string;
  title: string;
  description: string;
  imageUrl: string;
  readTime: string;
}

export enum ToolCategory {
  FINANCE = 'Finance',
  INSURANCE = 'Insurance',
  LEGAL = 'Legal',
  REAL_ESTATE = 'Real Estate',
  EDUCATION = 'Education',
  HEALTH = 'Health'
}
