// src/types/assignment.js

export const Difficulty = {
  EASY: "easy",
  MEDIUM: "medium",
  HARD: "hard",
};

export const Assignment = {
  id: "",
  title: "",
  description: "",
  difficulty: "",
  category: "",
  question: "",
  tables: [],
  sampleData: [],
  expectedColumns: [],
};

export const mockAssignmentType = {
  id: "",
  title: "",
  description: "",
  difficulty: "",
  category: "",
  question: "",
  tables: [],
  sampleData: [],
  expectedColumns: [],
};

export const mockQueryResult = {
  success: false,
  columns: [],
  rows: [],
  rowCount: 0,
  executionTime: 0,
};
