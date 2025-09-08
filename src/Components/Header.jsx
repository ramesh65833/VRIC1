// Header.jsx
const Header = () => {
  return (
    <header className="w-full h-16 bg-white shadow-md flex items-center justify-end px-6">
      {/* Profile */}
      <div className="flex items-center gap-3">
        <span className="text-gray-700 font-medium">Welcome, Ramesh</span>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d97925] to-orange-400 flex items-center justify-center text-white font-bold shadow">
          R
        </div>
      </div>
    </header>
  );
};

export default Header;
