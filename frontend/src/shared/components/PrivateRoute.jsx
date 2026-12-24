import React from "react";
import { useSelector } from "react-redux";
import useNavigateWithPageTransition from "./NavigateWithPageTransition"

const PrivateRoute = ({ children }) => {
  const user = useSelector((state) => state.auth.user);
  const navigate = useNavigateWithPageTransition();

  if(user) {
    navigate("/", 10, ["#3F7254", "#223128"][(Math.floor(Math.random() * 2))])
    return;
  }

  return <div>{children}</div>;
};

export default PrivateRoute;
