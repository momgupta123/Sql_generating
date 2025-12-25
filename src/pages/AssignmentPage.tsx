import { useState, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockAssignments } from '@/data/mockAssignments';
import { QueryResult } from '@/types/assignment';
import SQLEditor from '@/components/editor/SQLEditor';
import SchemaViewer from '@/components/editor/SchemaViewer';
import SampleDataViewer from '@/components/editor/SampleDataViewer';
import ResultsPanel from '@/components/editor/ResultsPanel';
import HintPanel from '@/components/editor/HintPanel';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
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
} from 'lucide-react';
import { toast } from 'sonner';

const AssignmentPage = () => {
  const { id } = useParams<{ id: string }>();
  const assignment = mockAssignments.find((a) => a.id === id);
  
  const [query, setQuery] = useState('-- Write your SQL query here\n\nSELECT ');
  const [result, setResult] = useState<QueryResult | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [activeTab, setActiveTab] = useState('question');

  const currentIndex = mockAssignments.findIndex((a) => a.id === id);
  const prevAssignment = currentIndex > 0 ? mockAssignments[currentIndex - 1] : null;
  const nextAssignment = currentIndex < mockAssignments.length - 1 ? mockAssignments[currentIndex + 1] : null;

  const executeQuery = useCallback(async () => {
    if (!query.trim() || query.trim() === '-- Write your SQL query here\n\nSELECT') {
      toast.error('Please write a query before executing');
      return;
    }

    setIsExecuting(true);
    
    // Simulate query execution - in production, this would call the backend
    await new Promise((resolve) => setTimeout(resolve, 800));
    
    // Mock result based on the query
    const mockResult: QueryResult = {
      success: true,
      columns: ['first_name', 'last_name', 'salary'],
      rows: [
        { first_name: 'John', last_name: 'Doe', salary: 75000 },
        { first_name: 'Bob', last_name: 'Johnson', salary: 65000 },
      ],
      executionTime: Math.floor(Math.random() * 50) + 10,
      rowCount: 2,
    };

    // Simulate error for certain queries
    if (query.toLowerCase().includes('drop') || query.toLowerCase().includes('delete')) {
      setResult({
        success: false,
        error: 'ERROR: Permission denied. DROP and DELETE statements are not allowed in the sandbox environment.',
      });
    } else if (!query.toLowerCase().includes('select')) {
      setResult({
        success: false,
        error: 'ERROR: Only SELECT statements are allowed in this assignment.',
      });
    } else {
      setResult(mockResult);
      toast.success('Query executed successfully');
    }
    
    setIsExecuting(false);
  }, [query]);

  const resetQuery = () => {
    setQuery('-- Write your SQL query here\n\nSELECT ');
    setResult(null);
    toast.info('Query reset');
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
    easy: 'difficulty-easy',
    medium: 'difficulty-medium',
    hard: 'difficulty-hard',
  }[assignment.difficulty];

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-card shrink-0">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back</span>
          </Link>
          
          <div className="h-6 w-px bg-border" />
          
          <div className="flex items-center gap-3">
            <span className={`difficulty-badge ${difficultyClass}`}>
              {assignment.difficulty}
            </span>
            <h1 className="font-semibold text-sm md:text-base truncate max-w-[200px] md:max-w-none">
              {assignment.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {prevAssignment && (
            <Link to={`/assignment/${prevAssignment.id}`}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronLeft className="h-4 w-4" />
              </Button>
            </Link>
          )}
          <span className="text-xs text-muted-foreground hidden sm:inline">
            {currentIndex + 1} / {mockAssignments.length}
          </span>
          {nextAssignment && (
            <Link to={`/assignment/${nextAssignment.id}`}>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 min-h-0">
        <ResizablePanelGroup direction="horizontal">
          {/* Left Panel - Question & Data */}
          <ResizablePanel defaultSize={35} minSize={25}>
            <div className="h-full flex flex-col border-r border-border">
              <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col min-h-0">
                <TabsList className="w-full justify-start rounded-none border-b border-border bg-transparent h-auto p-0 shrink-0">
                  <TabsTrigger
                    value="question"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    <FileText className="h-4 w-4 mr-2" />
                    Question
                  </TabsTrigger>
                  <TabsTrigger
                    value="schema"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    <Table2 className="h-4 w-4 mr-2" />
                    Schema
                  </TabsTrigger>
                  <TabsTrigger
                    value="data"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    <Database className="h-4 w-4 mr-2" />
                    Data
                  </TabsTrigger>
                  <TabsTrigger
                    value="hints"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    <Lightbulb className="h-4 w-4 mr-2" />
                    Hints
                  </TabsTrigger>
                </TabsList>

                <div className="flex-1 min-h-0 overflow-auto">
                  <TabsContent value="question" className="h-full m-0 p-4">
                    <div className="prose prose-sm max-w-none">
                      <h3 className="text-lg font-semibold mb-4">{assignment.title}</h3>
                      <p className="text-muted-foreground mb-6">{assignment.description}</p>
                      <div className="p-4 rounded-lg bg-muted/50 border border-border">
                        <h4 className="font-medium mb-2">Your Task:</h4>
                        <p className="text-foreground">{assignment.question}</p>
                      </div>
                      {assignment.expectedColumns && (
                        <div className="mt-4 p-4 rounded-lg bg-accent/10 border border-accent/20">
                          <h4 className="font-medium text-accent mb-2">Expected Output Columns:</h4>
                          <code className="text-sm text-foreground">
                            {assignment.expectedColumns.join(', ')}
                          </code>
                        </div>
                      )}
                    </div>
                  </TabsContent>

                  <TabsContent value="schema" className="h-full m-0 p-4">
                    <SchemaViewer tables={assignment.tables} />
                  </TabsContent>

                  <TabsContent value="data" className="h-full m-0 p-4">
                    <SampleDataViewer data={assignment.sampleData} />
                  </TabsContent>

                  <TabsContent value="hints" className="h-full m-0 p-4">
                    <HintPanel assignment={assignment} currentQuery={query} />
                  </TabsContent>
                </div>
              </Tabs>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Right Panel - Editor & Results */}
          <ResizablePanel defaultSize={65} minSize={40}>
            <ResizablePanelGroup direction="vertical">
              {/* Editor */}
              <ResizablePanel defaultSize={50} minSize={30}>
                <div className="h-full flex flex-col">
                  <div className="panel-header shrink-0">
                    <span>SQL Editor</span>
                    <div className="flex items-center gap-2 ml-auto">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={resetQuery}
                        className="h-7 text-xs"
                      >
                        <RotateCcw className="h-3.5 w-3.5 mr-1" />
                        Reset
                      </Button>
                      <Button
                        size="sm"
                        onClick={executeQuery}
                        disabled={isExecuting}
                        className="h-7"
                      >
                        <Play className="h-3.5 w-3.5 mr-1" />
                        Run Query
                      </Button>
                    </div>
                  </div>
                  <div className="flex-1 min-h-0">
                    <SQLEditor value={query} onChange={setQuery} />
                  </div>
                </div>
              </ResizablePanel>

              <ResizableHandle withHandle />

              {/* Results */}
              <ResizablePanel defaultSize={50} minSize={20}>
                <div className="h-full flex flex-col bg-card">
                  <div className="panel-header shrink-0">
                    <span>Results</span>
                  </div>
                  <div className="flex-1 min-h-0 overflow-auto">
                    <ResultsPanel result={result} isLoading={isExecuting} />
                  </div>
                </div>
              </ResizablePanel>
            </ResizablePanelGroup>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default AssignmentPage;
