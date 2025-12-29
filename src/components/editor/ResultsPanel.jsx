import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { CheckCircle2, XCircle, Clock, Rows3 } from "lucide-react";

const ResultsPanel = ({ result, isLoading }) => {
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-12">
        <div className="h-8 w-8 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm">Executing query...</p>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-muted-foreground py-12">
        <Rows3 className="h-12 w-12 mb-4 opacity-30" />
        <p className="text-sm">Run a query to see results</p>
      </div>
    );
  }

  if (!result.success) {
    return (
      <div className="p-4">
        <div className="flex items-start gap-3 rounded-lg bg-destructive/10 border border-destructive/20 p-4">
          <XCircle className="h-5 w-5 text-destructive mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-destructive mb-1">
              Query Error
            </h4>
            <pre className="text-sm text-destructive/80 whitespace-pre-wrap font-mono">
              {result.error}
            </pre>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-2 bg-success/5 border-b border-success/20">
        <div className="flex items-center gap-2 text-success">
          <CheckCircle2 className="h-4 w-4" />
          <span className="text-sm font-medium">
            Query executed successfully
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs text-muted-foreground ml-auto">
          {typeof result.rowCount === "number" && (
            <span className="flex items-center gap-1">
              <Rows3 className="h-3.5 w-3.5" />
              {result.rowCount} row{result.rowCount !== 1 ? "s" : ""}
            </span>
          )}

          {typeof result.executionTime === "number" && (
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {result.executionTime} ms
            </span>
          )}
        </div>
      </div>

      {/* Table */}
      {Array.isArray(result.columns) &&
      Array.isArray(result.rows) &&
      result.rows.length > 0 ? (
        <ScrollArea className="flex-1">
          <table className="query-result-table">
            <thead>
              <tr>
                {result.columns.map((col) => (
                  <th key={col} className="whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {result.rows.map((row, rowIdx) => (
                <tr key={rowIdx}>
                  {result.columns.map((col) => (
                    <td key={col} className="whitespace-nowrap">
                      {row[col] === null ? (
                        <span className="italic text-muted-foreground">
                          NULL
                        </span>
                      ) : (
                        String(row[col])
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      ) : (
        <div className="flex items-center justify-center py-8 text-muted-foreground">
          <p className="text-sm">Query returned no results</p>
        </div>
      )}
    </div>
  );
};

export default ResultsPanel;
