import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Lightbulb, Loader2, X, Sparkles } from 'lucide-react';
import { Assignment } from '@/types/assignment';

interface HintPanelProps {
  assignment: Assignment;
  currentQuery: string;
}

const HintPanel = ({ assignment, currentQuery }: HintPanelProps) => {
  const [hint, setHint] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hintsUsed, setHintsUsed] = useState(0);

  const getHint = async () => {
    setIsLoading(true);
    
    // Simulate API call - in production, this would call the LLM endpoint
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const hints = [
      `Think about what SQL keyword is used to retrieve data from a table. The basic syntax starts with SELECT followed by the columns you want.`,
      `Consider the relationship between the tables. Look at the foreign key in the employees table - how does it connect to the departments table?`,
      `For filtering results, you'll need to use a WHERE clause. Think about what condition matches the requirement.`,
      `Aggregate functions like AVG(), SUM(), COUNT() are useful for calculations. Remember to GROUP BY when using aggregates with other columns.`,
      `Window functions use the OVER() clause. PARTITION BY divides rows into groups, and ORDER BY determines the ranking order within each group.`,
    ];
    
    setHint(hints[hintsUsed % hints.length]);
    setHintsUsed((prev) => prev + 1);
    setIsLoading(false);
  };

  const clearHint = () => {
    setHint(null);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-accent" />
          <span className="text-sm font-medium">AI Hints</span>
        </div>
        {hintsUsed > 0 && (
          <span className="text-xs text-muted-foreground">
            {hintsUsed} hint{hintsUsed !== 1 ? 's' : ''} used
          </span>
        )}
      </div>

      {hint ? (
        <div className="relative rounded-lg bg-accent/10 border border-accent/20 p-4">
          <button
            onClick={clearHint}
            className="absolute top-2 right-2 p-1 rounded-md hover:bg-accent/20 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
          <div className="flex gap-3 pr-6">
            <Lightbulb className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
            <p className="text-sm text-foreground leading-relaxed">{hint}</p>
          </div>
        </div>
      ) : (
        <Button
          onClick={getHint}
          disabled={isLoading}
          variant="outline"
          className="w-full border-accent/30 hover:bg-accent/10 hover:border-accent/50 hover:text-accent"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Getting hint...
            </>
          ) : (
            <>
              <Lightbulb className="h-4 w-4 mr-2" />
              Get a Hint
            </>
          )}
        </Button>
      )}

      <p className="text-xs text-muted-foreground">
        Hints provide guidance without revealing the solution. Use them when you're stuck!
      </p>
    </div>
  );
};

export default HintPanel;
