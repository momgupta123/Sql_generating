import { useState } from 'react';
import { mockAssignments } from '@/data/mockAssignments';
import AssignmentCard from '@/components/assignments/AssignmentCard';
import { Difficulty } from '@/types/assignment';
import { Search, Filter, Database, GraduationCap, Code2, Sparkles } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const Index = () => {
  const [search, setSearch] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState<Difficulty | 'all'>('all');

  const filteredAssignments = mockAssignments.filter((assignment) => {
    const matchesSearch =
      assignment.title.toLowerCase().includes(search.toLowerCase()) ||
      assignment.description.toLowerCase().includes(search.toLowerCase()) ||
      assignment.category.toLowerCase().includes(search.toLowerCase());
    const matchesDifficulty =
      difficultyFilter === 'all' || assignment.difficulty === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  const stats = {
    total: mockAssignments.length,
    easy: mockAssignments.filter((a) => a.difficulty === 'easy').length,
    medium: mockAssignments.filter((a) => a.difficulty === 'medium').length,
    hard: mockAssignments.filter((a) => a.difficulty === 'hard').length,
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjI4M2YiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-50" />
        
        <div className="container relative py-16 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              Learn SQL by Doing
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Master SQL with{' '}
              <span className="gradient-text">Hands-On Practice</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Practice SQL queries against real datasets. Get intelligent hints powered by AI. Track your progress as you learn.
            </p>
            
            <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Database className="h-5 w-5 text-primary" />
                <span>{stats.total} Assignments</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Code2 className="h-5 w-5 text-accent" />
                <span>Real SQL Execution</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <GraduationCap className="h-5 w-5 text-success" />
                <span>AI-Powered Hints</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assignments Section */}
      <section className="container py-12">
        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search assignments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <div className="flex gap-1 p-1 bg-muted rounded-lg">
              {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                <Button
                  key={diff}
                  variant={difficultyFilter === diff ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setDifficultyFilter(diff)}
                  className={`capitalize ${
                    difficultyFilter === diff ? '' : 'text-muted-foreground'
                  }`}
                >
                  {diff === 'all' ? 'All' : diff}
                  {diff !== 'all' && (
                    <span className="ml-1.5 text-xs opacity-70">
                      ({stats[diff]})
                    </span>
                  )}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Assignment Grid */}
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
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <Database className="h-16 w-16 text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold mb-2">No assignments found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filter criteria
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default Index;
