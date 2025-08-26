import { Navigate } from "react-router-dom";

export const PrivateRoute = ({ Component, isAuthorized, fallBackPath }) => {
  return isAuthorized ? Component : <Navigate to={fallBackPath} />;
};
