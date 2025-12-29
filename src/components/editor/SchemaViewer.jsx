// ❌ REMOVE THIS LINE (it is unused and breaking the app)
// import { TableSchema } from '@/types/assignment';

import { Table2, Key, Circle } from 'lucide-react';

const SchemaViewer = ({ tables }) => {
  return (
    <div className="space-y-4">
      {tables.map((table) => (
        <div
          key={table.name}
          className="rounded-lg border border-border bg-card overflow-hidden"
        >
          <div className="flex items-center gap-2 px-4 py-3 bg-muted/50 border-b border-border">
            <Table2 className="h-4 w-4 text-primary" />
            <span className="font-mono font-semibold text-sm">
              {table.name}
            </span>
          </div>

          <div className="divide-y divide-border/50">
            {table.columns.map((column) => (
              <div
                key={column.name}
                className="flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-muted/30 transition-colors"
              >
                {column.isPrimaryKey ? (
                  <Key className="h-3.5 w-3.5 text-warning flex-shrink-0" />
                ) : (
                  <Circle className="h-2 w-2 text-muted-foreground flex-shrink-0" />
                )}

                <span className="font-mono font-medium text-foreground">
                  {column.name}
                </span>

                <span className="font-mono text-xs text-muted-foreground ml-auto">
                  {column.type}
                </span>

                {column.nullable && (
                  <span className="text-xs text-muted-foreground/60 italic">
                    nullable
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SchemaViewer;
