import { useState, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { mockAssignments } from "@/data/mockAssignments";
import SQLEditor from "@/components/editor/SQLEditor";
import SchemaViewer from "@/components/editor/SchemaViewer";
import SampleDataViewer from "@/components/editor/SampleDataViewer";
import ResultsPanel from "@/components/editor/ResultsPanel";
import HintPanel from "@/components/editor/HintPanel";
import { Button } from "@/components/ui/button";
import "../index.css";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import {
  ArrowLeft,
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Table2,
  Database,
  FileText,
  Lightbulb,
} from "lucide-react";
import { toast } from "sonner";

const AssignmentPage = () => {
  const { id } = useParams();
  const assignment = mockAssignments.find((a) => String(a.id) === String(id));

  const [query, setQuery] = useState(
    "-- Write your SQL query here\n\nSELECT "
  );
  const [result, setResult] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTab, setActiveTab] = useState("question");

  const currentIndex = mockAssignments.findIndex(
    (a) => String(a.id) === String(id)
  );
  const prevAssignment =
    currentIndex > 0 ? mockAssignments[currentIndex - 1] : null;
  const nextAssignment =
    currentIndex < mockAssignments.length - 1
      ? mockAssignments[currentIndex + 1]
      : null;

  const executeQuery = useCallback(async () => {
    if (!query.trim() || query.trim().toLowerCase() === "select") {
      toast.error("Please write a query before executing");
      return;
    }

    setIsExecuting(true);
    await new Promise((r) => setTimeout(r, 800));

    if (
      query.toLowerCase().includes("drop") ||
      query.toLowerCase().includes("delete")
    ) {
      setResult({
        success: false,
        error:
          "DROP and DELETE statements are not allowed in the sandbox environment.",
      });
      setIsExecuting(false);
      return;
    }

    if (!query.toLowerCase().includes("select")) {
      setResult({
        success: false,
        error: "Only SELECT queries are allowed in this assignment.",
      });
      setIsExecuting(false);
      return;
    }

    setResult({
      success: true,
      columns: ["first_name", "last_name", "salary"],
      rows: [
        { first_name: "John", last_name: "Doe", salary: 60000 },
        { first_name: "Bob", last_name: "Johnson", salary: 55000 },
      ],
      rowCount: 2,
      executionTime: `${Math.floor(Math.random() * 50) + 10} ms`,
    });

    toast.success("Query executed successfully");
    setIsExecuting(false);
  }, [query]);

  const resetQuery = () => {
    setQuery("-- Write your SQL query here\n\nSELECT ");
    setResult(null);
    toast.info("Query reset");
  };

  if (!assignment) {
    return (
      <div className="container py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Assignment not found</h1>
        <Link to="/" className="text-primary hover:underline">
          Go back to assignments
        </Link>
      </div>
    );
  }

  const difficultyClass = {
    easy: "difficulty-easy",
    medium: "difficulty-medium",
    hard: "difficulty-hard",
  }[assignment.difficulty];

  return (
   <div className="assignment-page h-[calc(100vh-4rem)] flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b bg-card">
        <div className="flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2">
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </Link>

          <span className={`difficulty-badge ${difficultyClass}`}>
            {assignment.difficulty}
          </span>

          <h1 className="font-semibold text-sm truncate">
            {assignment.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {prevAssignment && (
            <Link to={`/assignment/${prevAssignment.id}`}>
              <Button variant="ghost" size="icon">
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </Link>
          )}
          {nextAssignment && (
            <Link to={`/assignment/${nextAssignment.id}`}>
              <Button variant="ghost" size="icon">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 min-h-0">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={35}>
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="h-full"
            >
              <TabsList>
                <TabsTrigger value="question">
                  <FileText className="h-4 w-4 mr-1" />
                  Question
                </TabsTrigger>
                <TabsTrigger value="schema">
                  <Table2 className="h-4 w-4 mr-1" />
                  Schema
                </TabsTrigger>
                <TabsTrigger value="data">
                  <Database className="h-4 w-4 mr-1" />
                  Data
                </TabsTrigger>
                <TabsTrigger value="hints">
                  <Lightbulb className="h-4 w-4 mr-1" />
                  Hints
                </TabsTrigger>
              </TabsList>

              <TabsContent value="question">
                <p>{assignment.question}</p>
              </TabsContent>
              <TabsContent value="schema">
                <SchemaViewer tables={assignment.tables} />
              </TabsContent>
              <TabsContent value="data">
                <SampleDataViewer data={assignment.sampleData} />
              </TabsContent>
              <TabsContent value="hints">
                <HintPanel assignment={assignment} currentQuery={query} />
              </TabsContent>
            </Tabs>
          </ResizablePanel>

          <ResizableHandle />

          <ResizablePanel defaultSize={65}>
            <ResizablePanelGroup direction="vertical">
              <ResizablePanel defaultSize={50}>
                <div className="panel-header">
                  SQL Editor
                  <div className="ml-auto flex gap-2">
                    <Button size="sm" variant="ghost" onClick={resetQuery}>
                      <RotateCcw className="h-4 w-4 mr-1" />
                      Reset
                    </Button>
                    <Button size="sm" onClick={executeQuery}>
                      <Play className="h-4 w-4 mr-1" />
                      Run
                    </Button>
                  </div>
                </div>
                <SQLEditor value={query} onChange={setQuery} />
              </ResizablePanel>

              <ResizableHandle />

              <ResizablePanel defaultSize={50}>
                <ResultsPanel result={result} isLoading={isExecuting} />
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default AssignmentPage;
