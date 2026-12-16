import { Toaster } from "./components/ui/sonner";
import { usePageViewTracking } from "./hooks/usePageViewTracking";
import AuthProvider from "./provider/AuthProvider";
import RootRoute from "./RootRoute";

function App() {
  usePageViewTracking();

  return (
    <AuthProvider>
      <RootRoute />
      <Toaster position="top-center" />
    </AuthProvider>
  );
}

export default App;
