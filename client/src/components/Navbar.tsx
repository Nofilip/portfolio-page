import { Link } from "react-router-dom";


 export default function Navbar() {
  return (
    <nav className="text-white flex justify-between items-center mb-8">
      <h1 className="text-2xl font-bold">Portfolio</h1>
      <div className="p-4 rounded-lg font-bold">
        <Link to="/" className="mr-4 hover:underline">Home</Link>
        <Link to="/about" className="mr-4 hover:underline">About</Link>
        <Link to="/projects" className="mr-4 hover:underline">Projects</Link>
        <Link to="/contact" className="hover:underline">Contact</Link>
      </div>
    </nav>
  )
}

