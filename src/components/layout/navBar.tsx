// import { a } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="bg-indigo-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <div className="text-xl font-bold tracking-wide">
          MyBrand
        </div>

        {/* Menu */}
        <ul className="flex items-center gap-8 text-sm font-medium">
          <li>
            <a href="/" className="hover:text-indigo-300 transition">
              Home
            </a>
          </li>

          <li>
            <a href="/#" className="hover:text-indigo-300 transition">
              About
            </a>
          </li>
        </ul>

        {/* Auth Buttons */}
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 border border-white rounded-md hover:bg-white hover:text-indigo-900 transition">
            Login
          </button>

          <button className="px-4 py-2 bg-white text-indigo-900 rounded-md font-semibold hover:bg-indigo-200 transition">
            Register
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar
