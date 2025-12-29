import { useState } from "react";
import { mockAssignments } from "@/data/mockAssignments";
import AssignmentCard from "@/components/assignments/AssignmentCard";
import { Search, Filter, Database, GraduationCap, Code2, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Index = () => {
  const [search, setSearch] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const filteredAssignments = mockAssignments.filter((assignment) => {
    const matchesSearch =
      assignment.title.toLowerCase().includes(search.toLowerCase()) ||
      assignment.description.toLowerCase().includes(search.toLowerCase()) ||
      assignment.category.toLowerCase().includes(search.toLowerCase());

    const matchesDifficulty =
      difficultyFilter === "all" || assignment.difficulty === difficultyFilter;

    return matchesSearch && matchesDifficulty;
  });

  const stats = {
    total: mockAssignments.length,
    easy: mockAssignments.filter((a) => a.difficulty === "easy").length,
    medium: mockAssignments.filter((a) => a.difficulty === "medium").length,
    hard: mockAssignments.filter((a) => a.difficulty === "hard").length,
  };

  const difficulties = ["all", "easy", "medium", "hard"];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="container relative py-16">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Learn SQL by Doing
            </div>

            <h1 className="text-4xl font-bold mb-6">
              Master SQL with{" "}
              <span className="gradient-text">Hands-On Practice</span>
            </h1>

            <p className="text-lg text-muted-foreground mb-10">
              Practice SQL queries against real datasets and improve your skills.
            </p>

            <div className="flex justify-center gap-8 text-sm">
              <div className="flex items-center gap-2">
                <Database className="h-5 w-5 text-primary" />
                <span>{stats.total} Assignments</span>
              </div>
              <div className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-accent" />
                <span>Real SQL Execution</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-success" />
                <span>AI-Powered Hints</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assignments */}
      <section className="container py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search assignments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-1 p-1 bg-muted rounded-lg">
              {difficulties.map((diff) => (
                <Button
                  key={diff}
                  size="sm"
                  variant={difficultyFilter === diff ? "default" : "ghost"}
                  onClick={() => setDifficultyFilter(diff)}
                  className="capitalize"
                >
                  {diff === "all" ? "All" : diff}
                  {diff !== "all" && (
                    <span className="ml-1 text-xs opacity-70">
                      ({stats[diff]})
                    </span>
                  )}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Grid */}
        {filteredAssignments.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredAssignments.map((assignment, index) => (
              <AssignmentCard
                key={assignment.id}
                assignment={assignment}
                index={index}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Database className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold">No assignments found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
