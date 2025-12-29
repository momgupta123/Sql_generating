
import { Assignment } from "../types/assignment";

export const mockAssignments = [
  {
    id: "1",
    title: "Select All Employees",
    description: "Learn to retrieve all records from a table using the SELECT statement.",
    difficulty: "easy",
    category: "SELECT Basics",
    question: "Write a SQL query to retrieve all columns and all rows from the `employees` table.",

    tables: [
      {
        name: "employees",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "email", type: "VARCHAR(100)", nullable: false },
          { name: "department_id", type: "INTEGER", nullable: true },
          { name: "salary", type: "DECIMAL(10,2)", nullable: false },
          { name: "hire_date", type: "DATE", nullable: false },
        ],
      },
    ],

    sampleData: [
      {
        tableName: "employees",
        columns: [
          "id",
          "first_name",
          "last_name",
          "email",
          "department_id",
          "salary",
          "hire_date",
        ],
        rows: [
          [1, "John", "Doe", "john.doe@company.com", 1, 75000.0, "2020-01-15"],
          [2, "Jane", "Smith", "jane.smith@company.com", 2, 82000.0, "2019-06-20"],
          [3, "Bob", "Johnson", "bob.johnson@company.com", 1, 65000.0, "2021-03-10"],
          [4, "Alice", "Williams", "alice.williams@company.com", 3, 90000.0, "2018-11-05"],
          [5, "Charlie", "Brown", "charlie.brown@company.com", null, 55000.0, "2022-07-01"],
        ],
      },
    ],
  },

  {
    id: "2",
    title: "Filter by Department",
    description: "Use the WHERE clause to filter results based on specific conditions.",
    difficulty: "easy",
    category: "WHERE Clause",
    question:
      "Write a SQL query to retrieve all employees who work in department_id = 1. Return their first_name, last_name, and salary.",

    tables: [
      {
        name: "employees",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "email", type: "VARCHAR(100)", nullable: false },
          { name: "department_id", type: "INTEGER", nullable: true },
          { name: "salary", type: "DECIMAL(10,2)", nullable: false },
          { name: "hire_date", type: "DATE", nullable: false },
        ],
      },
    ],

    sampleData: [
      {
        tableName: "employees",
        columns: [
          "id",
          "first_name",
          "last_name",
          "email",
          "department_id",
          "salary",
          "hire_date",
        ],
        rows: [
          [1, "John", "Doe", "john.doe@company.com", 1, 75000.0, "2020-01-15"],
          [2, "Jane", "Smith", "jane.smith@company.com", 2, 82000.0, "2019-06-20"],
          [3, "Bob", "Johnson", "bob.johnson@company.com", 1, 65000.0, "2021-03-10"],
          [4, "Alice", "Williams", "alice.williams@company.com", 3, 90000.0, "2018-11-05"],
          [5, "Charlie", "Brown", "charlie.brown@company.com", null, 55000.0, "2022-07-01"],
        ],
      },
    ],

    expectedColumns: ["first_name", "last_name", "salary"],
  },

  {
    id: "3",
    title: "Join Employees and Departments",
    description: "Practice INNER JOIN to combine data from multiple related tables.",
    difficulty: "medium",
    category: "JOINs",
    question:
      "Write a SQL query to retrieve employee names along with their department names.",

    tables: [
      {
        name: "employees",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "department_id", type: "INTEGER", nullable: true },
          { name: "salary", type: "DECIMAL(10,2)", nullable: false },
        ],
      },
      {
        name: "departments",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "department_name", type: "VARCHAR(100)", nullable: false },
          { name: "location", type: "VARCHAR(100)", nullable: false },
        ],
      },
    ],

    sampleData: [
      {
        tableName: "employees",
        columns: ["id", "first_name", "last_name", "department_id", "salary"],
        rows: [
          [1, "John", "Doe", 1, 75000.0],
          [2, "Jane", "Smith", 2, 82000.0],
          [3, "Bob", "Johnson", 1, 65000.0],
          [4, "Alice", "Williams", 3, 90000.0],
          [5, "Charlie", "Brown", null, 55000.0],
        ],
      },
      {
        tableName: "departments",
        columns: ["id", "department_name", "location"],
        rows: [
          [1, "Engineering", "Building A"],
          [2, "Marketing", "Building B"],
          [3, "Finance", "Building C"],
          [4, "HR", "Building A"],
        ],
      },
    ],

    expectedColumns: ["first_name", "last_name", "department_name"],
  },

  {
    id: "4",
    title: "Aggregate Salary by Department",
    description: "Use GROUP BY with aggregate functions to analyze data.",
    difficulty: "medium",
    category: "Aggregation",
    question:
      "Write a SQL query to find the average salary for each department.",

    tables: [
      {
        name: "employees",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "department_id", type: "INTEGER", nullable: true },
          { name: "salary", type: "DECIMAL(10,2)", nullable: false },
        ],
      },
      {
        name: "departments",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "department_name", type: "VARCHAR(100)", nullable: false },
        ],
      },
    ],

    sampleData: [
      {
        tableName: "employees",
        columns: ["id", "first_name", "last_name", "department_id", "salary"],
        rows: [
          [1, "John", "Doe", 1, 75000.0],
          [2, "Jane", "Smith", 2, 82000.0],
          [3, "Bob", "Johnson", 1, 65000.0],
          [4, "Alice", "Williams", 3, 90000.0],
          [5, "David", "Lee", 2, 78000.0],
          [6, "Emma", "Davis", 1, 85000.0],
        ],
      },
      {
        tableName: "departments",
        columns: ["id", "department_name"],
        rows: [
          [1, "Engineering"],
          [2, "Marketing"],
          [3, "Finance"],
        ],
      },
    ],

    expectedColumns: ["department_name", "avg_salary"],
  },

  {
    id: "5",
    title: "Subquery Average Salaries",
    description: "Use subqueries to solve complex filtering problems.",
    difficulty: "hard",
    category: "Subqueries",
    question:
      "Write a SQL query to find all employees whose salary is above the company-wide average salary.",

    tables: [
      {
        name: "employees",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "department_id", type: "INTEGER", nullable: true },
          { name: "salary", type: "DECIMAL(10,2)", nullable: false },
        ],
      },
    ],

    sampleData: [
      {
        tableName: "employees",
        columns: ["id", "first_name", "last_name", "department_id", "salary"],
        rows: [
          [1, "John", "Doe", 1, 75000.0],
          [2, "Jane", "Smith", 2, 82000.0],
          [3, "Bob", "Johnson", 1, 65000.0],
          [4, "Alice", "Williams", 3, 90000.0],
          [5, "Charlie", "Brown", null, 55000.0],
          [6, "David", "Lee", 2, 78000.0],
        ],
      },
    ],

    expectedColumns: ["first_name", "last_name", "salary", "salary_difference"],
  },

  {
    id: "6",
    title: "Window Functions by Salary",
    description: "Master window functions with RANK and PARTITION BY.",
    difficulty: "hard",
    category: "Window Functions",
    question:
      "Write a SQL query to rank employees within their department by salary.",

    tables: [
      {
        name: "employees",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "first_name", type: "VARCHAR(50)", nullable: false },
          { name: "last_name", type: "VARCHAR(50)", nullable: false },
          { name: "department_id", type: "INTEGER", nullable: true },
          { name: "salary", type: "DECIMAL(10,2)", nullable: false },
        ],
      },
      {
        name: "departments",
        columns: [
          { name: "id", type: "INTEGER", nullable: false, isPrimaryKey: true },
          { name: "department_name", type: "VARCHAR(100)", nullable: false },
        ],
      },
    ],

    sampleData: [
      {
        tableName: "employees",
        columns: ["id", "first_name", "last_name", "department_id", "salary"],
        rows: [
          [1, "John", "Doe", 1, 75000.0],
          [2, "Jane", "Smith", 2, 82000.0],
          [3, "Bob", "Johnson", 1, 65000.0],
          [4, "Alice", "Williams", 1, 90000.0],
          [5, "Charlie", "Brown", null, 55000.0],
          [6, "David", "Lee", 2, 78000.0],
        ],
      },
      {
        tableName: "departments",
        columns: ["id", "department_name"],
        rows: [
          [1, "Engineering"],
          [2, "Marketing"],
        ],
      },
    ],

    expectedColumns: [
      "first_name",
      "last_name",
      "department_name",
      "salary",
      "salary_rank",
    ],
  },
];
