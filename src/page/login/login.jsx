import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Base_URL } from "@/utils/api";

import { useLoading } from "../../components/loading/loadingContext";
import { LoginProvider } from "@/components/loginContext/loginContext";
import { AiOutlineMail, AiOutlineLock } from "react-icons/ai";
import axios from "axios";

const initialValue = { email: "", password: "" };

export const Login = () => {
  const { setIsLoading } = useLoading();
  const [loginCredential, setLoginCredential] = useState(initialValue);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginCredential((prev) => ({ ...prev, [name]: value }));
  };

  const handleLogin = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 3000));
      const response = await axios.post(`${Base_URL}/login`, loginCredential);
      // await new Promise((resolve) => setTimeout(resolve, 3000));
      // const response = {
      //   data: {
      //     status: "success",
      //     email: loginCredential.email,
      //     password: loginCredential.password,
      //   },
      // };

      if (response.data.status === "success") {
        localStorage.setItem("token", "yahaha");
        toast.success("Login Successful!");
        setTimeout(() => {
          if (localStorage.getItem("token")) {
            navigate("/dashboard");
          } else {
            toast.error("Error: Token not set properly.");
          }
        }, 4000);
      } else {
        toast.error(`Error: ${response.data.status}`);
      }
    } catch (error) {
      toast.error(`Error: ${error.message}`);
      setIsLoading(false);
    } finally {
      setIsLoading(false);
    }
  };

  const navigate = useNavigate();

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
      <div className="flex min-h-screen w-full flex-row bg-gradient-to-br from-green-900 via-teal-800 to-blue-900 items-center justify-center">
        <div className="flex lg:w-full w-full min-h-screen">
          <div className="flex h-screen flex-col">
            <div className="z-10 flex w-full h-full items-end pt-10 relative -bottom-40">
              <div
                className="rounded-full bg-green-200  w-85 h-85 flex justify-center"
                style={{ marginLeft: "-150px" }}
              >
                <div
                  className="rounded-full w-70 h-70 bg-gradient-to-r from-green-600 mt-5 to-teal-600"
                  style={{ marginLeft: "-50px", marginTop: "50px" }}
                ></div>
              </div>
            </div>
          </div>
          <div className="lg:w-full w-full z-20 flex justify-center items-center h-full absolute">
            <div className="w-1/2 flex z-10 justify-center flex-col items-center h-screen">
              <div className="md:w-full lg:w-2/4 w-4/5 flex flex-col items-center px-10 justify-center h-3/5 md:mx-30 rounded bg-[background-color:var(--color-secondary)] backdrop-blur-sm shadow-md">
                <div className="w-full flex justify-center">
                  <img
                    src="/assets/images/logo.png"
                    className="w-[150px] md:w-[150px] lg:w-[150px]"
                  />
                </div>
                <div className="text-2xl font-medium text-center text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">
                 Smart Greenhouse
                </div>
                <div className="text-xl font-medium text-center mt-2 mb-5">
                  SMKN SPP LAMPUNG
                </div>

                <form
                  id="form-login"
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleLogin();
                  }}
                  className="w-full"
                >
                  <div className="w-full flex justify-center items-center">
                    <Input
                      type="email"
                      placeholder="Email"
                      label={"Email"}
                      onChange={handleChange}
                      value={loginCredential.email}
                      name={"email"}
                      icon={<AiOutlineMail />}
                    />
                  </div>
                  <div className="w-full mt-5 flex justify-center content-center">
                    <Input
                      type="password"
                      value={loginCredential.password}
                      placeholder="Password"
                      label={"Password"}
                      name={"password"}
                      onChange={handleChange}
                      icon={<AiOutlineLock />} // Add password (lock) icon
                    />
                  </div>

                  <Button
                    type={"submit"}
                    className={
                      "w-full bg-gradient-to-r from-green-600 mt-5 to-teal-600 hover:from-green-700 hover:to-teal-700 text-white shadow-lg"
                    }
                    onClick={() =>
                      document.getElementById("form-login").requestSubmit()
                    }
                  >
                    Login
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
