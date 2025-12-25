export type Difficulty = 'easy' | 'medium' | 'hard';

export interface TableSchema {
  name: string;
  columns: {
    name: string;
    type: string;
    nullable: boolean;
    isPrimaryKey?: boolean;
  }[];
}

export interface SampleData {
  tableName: string;
  columns: string[];
  rows: (string | number | null)[][];
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  question: string;
  tables: TableSchema[];
  sampleData: SampleData[];
  expectedColumns?: string[];
  category: string;
}

export interface QueryResult {
  success: boolean;
  columns?: string[];
  rows?: Record<string, unknown>[];
  error?: string;
  executionTime?: number;
  rowCount?: number;
}

export interface HintResponse {
  hint: string;
  isLoading: boolean;
  error?: string;
}
