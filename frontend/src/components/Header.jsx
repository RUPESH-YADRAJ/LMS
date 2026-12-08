import React from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "./Button";
import Login from "./Login";
import Register from "./Register";

const Header = () => {
  return (
    <>
      <nav className="navbar container pt-3 pb-3 align-items-start">
        <Link className="navbar-brand text-light" to="/">
          LMS
        </Link>
        <div>
          <Button class="btn-outline-info" text="Login" url="/login" />
          &nbsp;
          <Button class="btn-info" text="Register" url="/register" />
        </div>
      </nav>
    </>
  );
};

export default Header;
