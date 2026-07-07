import "./App.css";
import { RouterProvider } from "react-router";
import router from "./components/shared/routes/Router";

function App() {
  return (
    <>
      <RouterProvider router={router} />,
    </>
  );
}

export default App;
