function NavBar() {
    return (
      <nav className="flex items-center justify-between border-b border-[#e8e6e2] bg-[#faf9f7] px-8 py-2 sm:px-14">
        <a href="#" className="text-xl font-semibold text-[#292722]">
          hh<span className="text-[#a6b89b]">.</span>
        </a>
  
        <div className="flex items-center gap-2">
          <a
            href="#"
            className="rounded-full border border-[#bdb9b2] px-5 py-1.5 text-xs text-[#292722]"
          >
            Log in
          </a>
  
          <a
            href="#"
            className="rounded-full bg-[#292722] px-5 py-1.5 text-xs text-white"
          >
            Sign up
          </a>
        </div>
      </nav>
    )
  }
  
  export default NavBar