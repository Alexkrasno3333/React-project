const Sidebar = () => (
  <aside className="w-25 bg-light border-end p-3">
    <h2>Navigation</h2>
    <ul className="list-unstyled d-flex flex-column gap-3">
      <li>
        <a className="text-dark text-decoration-none" href="#">
          Home
        </a>
      </li>
      <li>
        <a className="text-dark text-decoration-none" href="#">
          Profile
        </a>
      </li>
      <li>
        <a className="text-dark text-decoration-none" href="#">
          Settings
        </a>
      </li>
      <li>
        <a className="text-dark text-decoration-none" href="#">
          Contacts
        </a>
      </li>
    </ul>
  </aside>
);
export default Sidebar;
