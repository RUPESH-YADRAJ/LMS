import React from "react";

const Login = () => {
  return (
    <>
      <div className="container">
        <div className="row justify-content-center ">
          <div className="col-md-6 bg-light-dark p-5 rounded">
            <form action="">
              <div className="mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Username"
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  className="form-control"
                  placeholder="Password"
                />
              </div>
            </form>
            <button type="submit" className="btn btn-info d-block mx-auto">
              Login
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
