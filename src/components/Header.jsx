export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo */}
          <div className="flex-shrink-0 text-2xl font-bold text-green-600">
            🍴 MyRecipes
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6 text-gray-700 font-medium">
            <a href="/" className="hover:text-green-600">Home</a>
            <a href="/recipes" className="hover:text-green-600">Recipes</a>
            <a href="/category" className="hover:text-green-600">Categories</a>
            <a href="/about" className="hover:text-green-600">About</a>
            <a href="/contact" className="hover:text-green-600">Contact</a>
          </nav>

          {/* Search Bar */}
          <div className="hidden md:flex items-center">
            <input
              type="text"
              placeholder="Search recipes..."
              className="px-3 py-2 rounded-l-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button className="bg-green-600 text-white px-4 py-2 rounded-r-lg hover:bg-green-700">
              Search
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button className="text-gray-700 hover:text-green-600">
              ☰
            </button>
          </div>

        </div>
      </div>
    </header>
  );
}
