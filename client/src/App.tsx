/**
 * NubeMédica — App.tsx
 * Design: Clínica Nórdica — layout principal con sidebar y routing por módulos
 */
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AppProvider, useApp } from "./contexts/AppContext";
import ErrorBoundary from "./components/ErrorBoundary";
import Sidebar, { MobileTopBar } from "./components/Sidebar";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Agenda from "./pages/Agenda";
import Patients from "./pages/Patients";
import Notifications from "./pages/Notifications";

function AppContent() {
  const { isAuthenticated, activeModule } = useApp();

  if (!isAuthenticated) {
    return <Login />;
  }

  const renderModule = () => {
    switch (activeModule) {
      case "dashboard": return <Dashboard />;
      case "agenda": return <Agenda />;
      case "patients": return <Patients />;
      case "notifications": return <Notifications />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Mobile sidebar */}
      <Sidebar mobile />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile top bar */}
        <MobileTopBar />

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          {renderModule()}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <AppProvider>
            <Toaster position="bottom-right" richColors />
            <AppContent />
          </AppProvider>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
