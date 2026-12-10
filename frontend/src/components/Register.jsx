import React from "react";
import Button from "./Button";
const Register = () => {
  return (
    <>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 bg-light-dark py-5 px-5 rounded">
            <form action="" className="">
              <div className="mb-3">
                <input
                  type="text"
                  placeholder="Username"
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <input
                  type="email"
                  placeholder="Email"
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  placeholder="Set Password"
                  className="form-control"
                />
              </div>
              <div className="mb-3">
                <input
                  type="password"
                  placeholder="Confirm Password"
                  className="form-control"
                />
              </div>
            </form>
            <button
              type="submit"
              className="btn btn-outline-info d-block mx-auto"
            >
              Register
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Register;
