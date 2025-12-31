import { NavLink } from "react-router-dom";
import menu_data from "../../data/menu-data";
import DropdownMenu from "../../components/common/DropdownMenu";

const Navbar = () => {
  // Program dropdown items
  const programItems = [
    { id: 1, link: "/cloud-tek", title: "Cloud Tek" },
    { id: 2, link: "/ai-tek", title: "AI Tek" },
    { id: 3, link: "/web-tek", title: "Web Tek" }
  ];

  // Filter out Programs from regular menu and handle it separately
  const regularMenuItems = menu_data.filter(menu => menu.title !== "Programs");
  
  return (
    <ul className="navbar-nav align-items-lg-center">
      {/* Logo only for mobile view */}
      <li className="d-block d-lg-none">
        {" "}
        {/* Show on small devices only */}
        <div className="logo p-0 mb-2">
          <NavLink to="/" className="d-block">
            <img
              src="/assets/images/logo/kodrBlack.png"
              alt="Kods Tech Logo"
              style={{ height: "8vh" }}
            />
          </NavLink>
        </div>
      </li>

      {/* Home first */}
      <li className="nav-item">
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
      </li>

      {/* Programs dropdown second */}
      <DropdownMenu title="Programs" items={programItems} />

      {/* Other regular menu items (excluding Home and Programs) */}
      {regularMenuItems.filter(menu => menu.title !== "Home").map((menu) => (
        <li key={menu.id} className="nav-item">
          <NavLink className="nav-link" to={menu.link}>
            {menu.title}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};

export default Navbar;
