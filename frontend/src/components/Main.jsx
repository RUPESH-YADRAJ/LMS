import React from "react";
import Button from "./Button";

const Main = () => {
  return (
    <>
      <div className="container">
        <div className="p-5 text-center bg-light-dark rounded">
          <h1 className="text-light">Learning Management System</h1>
          <p className="text-light">
            A centralized platform designed to simplify online learning, manage
            courses, track student progress, and provide easy access to
            educational resources. Learn, teach, and manage everything in one
            place.
          </p>
          <Button
            class="btn-outline-info"
            text="Explore Now"
            url="/dashboard"
          />
        </div>
      </div>
    </>
  );
};

export default Main;
