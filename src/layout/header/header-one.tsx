import { NavLink } from "react-router-dom";
// internal
import Navbar from "./navbar";
import useSticky from "../../hooks/use-sticky";
import LoginModal from "../../components/common/login-modal";

const HeaderOne = () => {
  const { sticky } = useSticky();
  return (
    <>
      <header
        className={`theme-main-menu menu-overlay menu-style-two sticky-menu ${
          sticky ? "fixed" : ""
        }`}
      >
        <div className="inner-content gap-fix">
          <div className="top-header position-relative">
            <div className="d-flex align-items-center w-100 justify-content-between">
              <div className="logo order-lg-0">
                <NavLink to="/" className="d-flex align-items-center">
                  <img
                    src="/assets/images/logo/teksLogo.png"
                    alt="logo"
                    style={{ height: "6vh",marginTop:"1rem" }}
                  />
                </NavLink>
              </div>

              <div className="right-widget order-lg-3 d-flex align-items-center">
                <ul className="d-flex align-items-center style-none">
                  {/* <li className="d-flex align-items-center login-btn-one me-3 me-md-0">
                    <img src="/assets/images/icon/icon_16.svg" alt="icon" className="lazy-img icon me-2" />
                    <a href="#" data-bs-toggle="modal" data-bs-target="#loginModal" className="fw-500">Login</a>
                  </li> */}
                  <li className="d-none d-md-inline-block ms-3">
                    <a
                      href="#"
                      data-bs-toggle="modal"
                      data-bs-target="#loginModal"
                      className="signup-btn-one icon-link"
                    >
                      <span>Free Demo</span>
                      {/* <div className="icon rounded-circle d-flex align-items-center justify-content-center"><i className="bi bi-arrow-right"></i></div> */}
                    </a>
                  </li>
                </ul>
              </div>
              <nav className="navbar navbar-expand-lg p-0 m-0 order-lg-2">
                <button
                  className="navbar-toggler d-block d-lg-none"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#navbarNav"
                  aria-controls="navbarNav"
                  aria-expanded="false"
                  aria-label="Toggle navigation"
                >
                  <span></span>
                </button>
                <div className="collapse navbar-collapse" id="navbarNav">
                  {/* header navbar start */}
                
                  <Navbar/>
                  {/* header navbar end */}
                </div>
              </nav>
            </div>
          </div>
        </div>
      </header>

      {/* login modal start */}
      <LoginModal/>
      {/* login modal end */}

      <style>
        {`
          .dropdown-menu {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            z-index: 1000;
            min-width: 160px;
            padding: 0.5rem 0;
            margin: 0;
            font-size: 1rem;
            color: #212529;
            text-align: left;
            list-style: none;
            background-color: #fff;
            background-clip: padding-box;
            border: 1px solid rgba(0,0,0,.15);
            border-radius: 0.375rem;
            box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.175);
          }

          .dropdown-menu.show {
            display: block;
          }

          .dropdown-item {
            display: block;
            width: 100%;
            padding: 0.25rem 1rem;
            clear: both;
            font-weight: 400;
            color: #212529;
            text-align: inherit;
            text-decoration: none;
            white-space: nowrap;
            background-color: transparent;
            border: 0;
            transition: color 0.15s ease-in-out, background-color 0.15s ease-in-out;
          }

          .dropdown-item:hover,
          .dropdown-item:focus {
            color: #1e2125;
            background-color: #e9ecef;
          }

          .dropdown-item.active,
          .dropdown-item:active {
            color: #fff;
            text-decoration: none;
            background-color: #0d6efd;
          }

          .nav-item.dropdown {
            position: relative;
          }

          .dropdown-toggle::after {
            display: inline-block;
            margin-left: 0.255em;
            vertical-align: 0.255em;
            content: "";
            border-top: 0.3em solid;
            border-right: 0.3em solid transparent;
            border-bottom: 0;
            border-left: 0.3em solid transparent;
          }
        `}
      </style>
    </>
  );
};

export default HeaderOne;
