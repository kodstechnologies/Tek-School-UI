
// internal
import RegisterForm from "../forms/register-form";
// import LoginForm from "../forms/login-form";

const LoginModal = () => {
  return (
    <div
      className="modal fade"
      id="loginModal"
      tabIndex={-1}
      aria-hidden="true"
    >
      <div className="modal-dialog modal-fullscreen modal-dialog-centered">
        <div className="container">
          <div className="user-data-form modal-content">
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="modal"
              aria-label="Close"
            ></button>
            <div className="form-wrapper m-auto d-flex align-items-center flex-column">

              <div className="tab-content mt-30">
                <div className="tab-pane show active" role="tabpanel" id="fc1">
                  <div className="text-center mb-20">
                    <h2>Join the free demo</h2>
                    <p>
                      Code, Create, Innovate!
                    </p>
                  </div>
                  {/* login form start */}
                  <RegisterForm />
                  {/* login form end */}
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
