const Header = () => (
  <header className=" d-flex justify-content-between align-items-center  bg-dark text-white p-3 ">
    <h1>My Website</h1>
    <nav className="d-flex gap-3 ">
      <a className="text-white text-decoration-none" href="#">
        Home
      </a>
      <a className="text-white text-decoration-none" href="#">
        About
      </a>
    </nav>
  </header>
);
export default Header;
