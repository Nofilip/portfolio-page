import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../sections/Footer";


export default function MainLayout() {
  return (
    <div className="px-4 min-h-screen flex flex-col bg-[url('/images/bg-pic.jpg')] bg-cover bg-center bg-no-repeat relative">
      {/* overlay */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      {/* content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Navbar />

        <main className="flex-1 px-4">
          <Outlet />
        </main>

        <Footer />
      </div>
    </div>
  );
}
