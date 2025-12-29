import Editor from "@monaco-editor/react";
import { Loader2 } from "lucide-react";

const SQLEditor = ({ value, onChange, readOnly = false }) => {
  // ✅ DEFINE ALL OPTIONS HERE
  const enabled = true;
  const fontSize = 14;
  const tabSize = 2;
  const scrollBeyondLastLine = false;
  const automaticLayout = true;
  const smoothScrolling = true;
  const contextmenu = true;
  const folding = true;
  const glyphMargin = true;
  const lineDecorationsWidth = 10;
  const lineNumbersMinChars = 3;

  const padding = {
    top: 12,
    bottom: 12,
  };

  const verticalScrollbarSize = 10;
  const horizontalScrollbarSize = 10;

  return (
    <div className="h-full w-full overflow-hidden rounded-lg border border-editor-border">
      <Editor
        height="100%"
        defaultLanguage="sql"
        value={value}
        onChange={(val) => onChange(val || "")}
        theme="vs-dark"
        loading={
          <div className="flex h-full items-center justify-center bg-editor">
            <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
          </div>
        }
        options={{
          minimap: { enabled },
          fontSize,
          fontFamily: "'JetBrains Mono', monospace",
          lineNumbers: "on",
          scrollBeyondLastLine,
          automaticLayout,
          tabSize,
          wordWrap: "on",
          padding,
          readOnly,
          renderLineHighlight: "all",
          cursorBlinking: "smooth",
          smoothScrolling,
          contextmenu,
          folding,
          glyphMargin,
          lineDecorationsWidth,
          lineNumbersMinChars,
          scrollbar: {
            vertical: "auto",
            horizontal: "auto",
            verticalScrollbarSize,
            horizontalScrollbarSize,
          },
        }}
      />
    </div>
  );
};

export default SQLEditor;
