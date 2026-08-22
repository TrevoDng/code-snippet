// src/types/index.ts
export interface LanguageOption {
  value: string;
  label: string;
  extension: string;
  prismLanguage: string;
}

export interface CodeSnippet {
  id?: string;
  title: string;
  code: string;
  language: string;
  fileName: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ScaleControlsProps {
  scale: number;
  onScaleChange: (scale: number) => void;
  onAutoResize: () => void;
  isAutoResized: boolean;
  label?: string;
  showControls?: boolean;
}

export const LANGUAGES: LanguageOption[] = [
  { value: 'javascript', label: 'JavaScript', extension: 'js', prismLanguage: 'javascript' },
  { value: 'typescript', label: 'TypeScript', extension: 'ts', prismLanguage: 'typescript' },
  { value: 'python', label: 'Python', extension: 'py', prismLanguage: 'python' },
  { value: 'java', label: 'Java', extension: 'java', prismLanguage: 'java' },
  { value: 'cpp', label: 'C++', extension: 'cpp', prismLanguage: 'cpp' },
  { value: 'php', label: 'PHP', extension: 'php', prismLanguage: 'php' },
  { value: 'ruby', label: 'Ruby', extension: 'rb', prismLanguage: 'ruby' },
  { value: 'css', label: 'CSS', extension: 'css', prismLanguage: 'css' },
  { value: 'html', label: 'HTML', extension: 'html', prismLanguage: 'html' },
  { value: 'sql', label: 'SQL', extension: 'sql', prismLanguage: 'sql' },
  { value: 'csharp', label: 'C#', extension: 'cs', prismLanguage: 'csharp' },
  { value: 'go', label: 'Go', extension: 'go', prismLanguage: 'go' },
  { value: 'rust', label: 'Rust', extension: 'rs', prismLanguage: 'rust' },
  { value: 'swift', label: 'Swift', extension: 'swift', prismLanguage: 'swift' },
];