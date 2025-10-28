import { ThemeProvider } from "@/components/ThemeProvider.tsx";
import Todos from "@/Todos.tsx";

import "./App.css";

function App() {
  return (
    <ThemeProvider defaultTheme={`dark`} storageKey={`ui-theme`}>
      <Todos />
    </ThemeProvider>
  );
}

export default App;
