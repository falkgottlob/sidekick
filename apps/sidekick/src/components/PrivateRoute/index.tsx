import React from "react";

import { useStore } from "@app/StoreContext";
import { UserRole } from "@commure/sidekick-utils";
import { RouteProps } from "react-router";
import { Route, Redirect } from "react-router-dom";

interface PrivateRouteProps extends RouteProps {
  roles: UserRole[];
}

export const PrivateRoute: React.FC<PrivateRouteProps> = ({
  component: Component, // eslint-disable-line @typescript-eslint/naming-convention
  roles,
  ...rest
}) => {
  const store = useStore();

  if (!Component) return null;

  return (
    <Route
      {...rest}
      render={props => {
        if (!store?.isAuthenticated) {
          // not logged in so redirect to login page with the return url
          return (
            <Redirect to={{ pathname: "/", state: { from: props.location } }} />
          );
        }

        // check if route is restricted by role
        console.log(
          "role",
          store?.openChannelUserInfo?.customData?.sidekickRole
        );
        if (
          roles?.indexOf(
            store?.openChannelUserInfo?.customData?.sidekickRole as UserRole
          ) === -1
        ) {
          // role not authorised so redirect to home page
          return <Redirect to={{ pathname: "/app-view" }} />;
        }

        // authorised so return component
        return <Component {...props} />;
      }}
    />
  );
};
