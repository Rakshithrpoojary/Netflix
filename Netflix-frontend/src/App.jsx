import { Routes, Route } from "react-router-dom";
import Cookies from "js-cookie";
import LoginRegisterContainer from "./componenets/LoginRegisterContainer";
import Login from "./componenets/Login";
import Signup from "./componenets/Signup";
import AuthcontextProvider from "./contexts/Authcontext";
import Home from "./componenets/Home";
import ViewDetails from "./componenets/ViewDetails";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Loginpage from "./componenets/Loginpage";

function App() {
  const navigate = useNavigate();

  useEffect(() => {
    const value = Cookies.get("AccessToken");
    console.log("cookie", value);

    if (value) {
      navigate("/home");
    }
  }, [navigate]);

  return (
    // <MoviecontextProvider>
    <AuthcontextProvider>
      <Routes>
        <Route path="/" element={<Loginpage />} />
        <Route path="/home" element={<LoginRegisterContainer />}>
          <Route path="signup" element={<Signup />} />
        </Route>
        <Route path="/home" element={<Home />} />
        <Route path="/details/:id" element={<ViewDetails />} />
      </Routes>
    </AuthcontextProvider>
    // </MoviecontextProvider>
  );
}

export default App;
