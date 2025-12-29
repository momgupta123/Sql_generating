import { useState } from "react";
import SQLEditor from "@/components/editor/SQLEditor";
import ResultsPanel from "@/components/editor/ResultsPanel";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw } from "lucide-react";
import "../index.css";
const PracticePage = () => {
  const [query, setQuery] = useState(
    "-- Write your SQL query here\nSELECT * FROM employees;"
  );
  const [results, setResults] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const handleExecuteQuery = () => {
    setIsExecuting(true);

    setTimeout(() => {
      if (query.toLowerCase().includes("select")) {
        setResults({
          success: true,
          columns: ["id", "name", "department", "salary"],
          rows: [
            {
              id: 1,
              name: "John Doe",
              department: "Engineering",
              salary: 60000,
            },
            {
              id: 2,
              name: "Jane Smith",
              department: "Marketing",
              salary: 55000,
            },
            {
              id: 3,
              name: "Bob Johnson",
              department: "Engineering",
              salary: 65000,
            },
          ],
          rowCount: 3,
          executionTime: "12 ms",
        });
      } else {
        setResults({
          success: false,
          error: "Only SELECT queries are allowed in practice mode",
        });
      }
      setIsExecuting(false);
    }, 500);
  };

  const handleReset = () => {
    setQuery("-- Write your SQL query here\nSELECT * FROM employees;");
    setResults(null);
  };

  return (
    <div className="container py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-2">SQL Practice</h1>
        <p className="text-muted-foreground">
          Practice your SQL queries in a free-form environment.
        </p>
      </div>

      <div className="grid gap-6">
        <div className="rounded-lg border bg-card overflow-hidden">
          <div className="flex items-center justify-between border-b bg-muted/50 px-4 py-2">
            <span className="text-sm font-medium">SQL Editor</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleReset}>
                <RotateCcw className="h-4 w-4 mr-1" />
                Reset
              </Button>
              <Button
                size="sm"
                onClick={handleExecuteQuery}
                disabled={isExecuting}
              >
                <Play className="h-4 w-4 mr-1" />
                {isExecuting ? "Running..." : "Run Query"}
              </Button>
            </div>
          </div>

          <div className="h-64">
            <SQLEditor value={query} onChange={setQuery} />
          </div>
        </div>

        <ResultsPanel result={results} isLoading={isExecuting} />
      </div>
    </div>
  );
};

export default PracticePage;
