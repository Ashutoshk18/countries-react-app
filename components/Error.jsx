import React from "react";
import { useRouteError } from "react-router-dom";
export default function Error() {
  const error = useRouteError();
  return (
    <div style={{ textAlign: "center" }}>
      <h1>{error.status}</h1>
      <h2>Something Went Wrong!!!</h2>
    </div>
  );
}
