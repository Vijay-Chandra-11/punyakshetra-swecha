import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet } from "react-router-dom"; // Import Outlet

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {/* Outlet is a placeholder that will be replaced by the component
        for the current route (e.g., <Index />, <Login />, <Dashboard />, etc.)
        as defined in your main.tsx file.
      */}
      <Outlet />
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

