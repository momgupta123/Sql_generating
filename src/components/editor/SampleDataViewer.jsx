// ❌ REMOVE this line (it is causing the crash)
// import { SampleData } from '@/types/assignment';

import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

const SampleDataViewer = ({ data }) => {
  return (
    <div className="space-y-4">
      {data.map((table) => (
        <div
          key={table.tableName}
          className="rounded-lg border border-border overflow-hidden"
        >
          <div className="px-4 py-2.5 bg-muted/50 border-b border-border">
            <span className="font-mono font-semibold text-sm text-primary">
              {table.tableName}
            </span>
            <span className="text-xs text-muted-foreground ml-2">
              ({table.rows.length} rows)
            </span>
          </div>

          <ScrollArea className="w-full">
            <table className="query-result-table">
              <thead>
                <tr>
                  {table.columns.map((col) => (
                    <th key={col} className="whitespace-nowrap">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row, rowIdx) => (
                  <tr key={rowIdx}>
                    {row.map((cell, cellIdx) => (
                      <td key={cellIdx} className="whitespace-nowrap">
                        {cell === null ? (
                          <span className="text-muted-foreground italic">
                            NULL
                          </span>
                        ) : (
                          String(cell)
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      ))}
    </div>
  );
};

export default SampleDataViewer;
