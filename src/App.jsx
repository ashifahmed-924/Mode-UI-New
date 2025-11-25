import LandingPage from "./pages/LandingPage";
import { OrientationProvider } from "./contexts/OrientationContext";

export default function App() {
  return (
    <OrientationProvider>
      <div className="w-full">
        <LandingPage />
      </div>
    </OrientationProvider>
  );
}
