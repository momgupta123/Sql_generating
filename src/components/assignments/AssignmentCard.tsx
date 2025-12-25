import { Link } from 'react-router-dom';
import { Assignment, Difficulty } from '@/types/assignment';
import { ChevronRight, Table2, FileCode } from 'lucide-react';

interface AssignmentCardProps {
  assignment: Assignment;
  index: number;
}

const difficultyConfig: Record<Difficulty, { label: string; class: string }> = {
  easy: { label: 'Easy', class: 'difficulty-easy' },
  medium: { label: 'Medium', class: 'difficulty-medium' },
  hard: { label: 'Hard', class: 'difficulty-hard' },
};

const AssignmentCard = ({ assignment, index }: AssignmentCardProps) => {
  const difficulty = difficultyConfig[assignment.difficulty];
  
  return (
    <Link
      to={`/assignment/${assignment.id}`}
      className="group block animate-slide-up"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative h-full rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 hover:-translate-y-1">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <span className={`difficulty-badge ${difficulty.class}`}>
                {difficulty.label}
              </span>
              <span className="text-xs text-muted-foreground px-2 py-0.5 bg-muted rounded-md">
                {assignment.category}
              </span>
            </div>
            
            <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
              {assignment.title}
            </h3>
            
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {assignment.description}
            </p>
            
            <div className="flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Table2 className="h-3.5 w-3.5" />
                {assignment.tables.length} table{assignment.tables.length > 1 ? 's' : ''}
              </span>
              <span className="flex items-center gap-1.5">
                <FileCode className="h-3.5 w-3.5" />
                SQL
              </span>
            </div>
          </div>
          
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-all group-hover:bg-primary group-hover:text-primary-foreground">
            <ChevronRight className="h-5 w-5" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default AssignmentCard;
