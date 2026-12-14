import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "./Button";
import { AuthContext } from "../AuthProvider";

const Header = () => {
  const { isLoggedIn, setIsLoggedIn } = useContext(AuthContext);
  return (
    <>
      <nav className="navbar container pt-3 pb-3 align-items-start">
        <Link className="navbar-brand text-light" to="/">
          LMS
        </Link>
        <div>
          {isLoggedIn ? (
            <button className="btn btn-danger">Logout</button>
          ) : (
            <>
              <Button class="btn-outline-info" text="Login" url="/login" />
              &nbsp;
              <Button class="btn-info" text="Register" url="/register" />
            </>
          )}
        </div>
      </nav>
    </>
  );
};

export default Header;
