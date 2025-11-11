/* eslint-disable no-unused-vars */
/* eslint-disable react/prop-types */
/* eslint-disable react/jsx-key */
import "./sidebar.css";
import { ImProfile } from "react-icons/im";
import { useNavigate } from "react-router-dom";
import { useMediaQuery } from "react-responsive";
import { ToastContainer, toast } from "react-toastify";
import { useLoading } from "../../components/loading/loadingContext";

import { TiDeviceDesktop } from "react-icons/ti";
import { VscSourceControl } from "react-icons/vsc";
import { useState, useEffect } from "react";
import IconRendered from "../icon/icon";
import { CgLogOut } from "react-icons/cg";
import { BiSolidWidget } from "react-icons/bi";
const Sidebar = ({ open, data, setOpen }) => {
  const navigate = useNavigate();
  const { setIsLoading } = useLoading();
  const [activeButton, setActiveButton] = useState("");
  const [currentTime, setCurrentTime] = useState(
    new Date().toLocaleTimeString()
  );
  const capitalizeFirstLetter = (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  };
  const checkToken = async () => {
    const token = await localStorage.getItem("token");
    if (!token) {
    }
  };
  const isMobile = useMediaQuery({ minWidth: 768, maxWidth: 991 });
  const handleButtonClick = (index) => {
    setActiveButton((prevActiveButton) => {
      let nextActiveButton;
      if (index === "Profile") {
        const profileRoute = "/profile";
        const currentRoute = window.location.pathname;
        const currentRouteSegments = currentRoute.split("/");
        const firstSegment = currentRouteSegments[1];
        if (firstSegment.toLowerCase() === "profile") {
          localStorage.setItem("activePage", firstSegment);
          nextActiveButton = capitalizeFirstLetter(
            firstSegment.replace(/[/0-9]/g, "").slice()
          );
        } else {
          // Jika bukan halaman profil, arahkan ke halaman profil
          navigate(profileRoute);
          localStorage.setItem("activePage", profileRoute.slice(1));
          nextActiveButton = capitalizeFirstLetter(
            profileRoute.replace(/[/0-9]/g, "").slice()
          );
        }
      } else {
        const route = index.toLowerCase();
        nextActiveButton = capitalizeFirstLetter(route);
        localStorage.setItem("activePage", route);
        navigate(route);
      }
      return nextActiveButton;
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval); // Cleanup the interval on component unmount
  }, []);
  const handleLogOut = async () => {
    try {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 3000));

      setTimeout(() => {
        if (localStorage.getItem("token")) {
          localStorage.removeItem("token");
          navigate("/login");
        } else {
          toast.error("Error: Token not remove properly.");
        }
      }, 4000);
      toast.success("Logout Successful!");
    } catch (error) {
      setIsLoading(false);
      toast.error("Logout Failed!");
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // checkToken()
    const storedActivePage = localStorage.getItem("activePage");
    const active = storedActivePage
      ? capitalizeFirstLetter(storedActivePage.replace(/[/0-9]/g, "").slice())
      : "";
    setActiveButton(active);
    console.log(active);
    if (isMobile) {
      setOpen(false);
    }
  }, [data, navigate, isMobile]);
  useEffect(() => {
    // checkToken()
    const handleBeforeUnload = (event) => {
      localStorage.removeItem("activePage");
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);
  useEffect(() => {
    console.log(data);
    // checkToken()
    const currentPathname = window.location.pathname;
    const pathSegments = currentPathname.split("/");
    const firstSegment = pathSegments[1];
    const newActivePage = firstSegment || "dashboard";
    localStorage.setItem("activePage", newActivePage);
    setActiveButton(capitalizeFirstLetter(firstSegment) || "");
    console.log(capitalizeFirstLetter(firstSegment));
  }, [localStorage.getItem("activePage"), navigate]);

  useEffect(() => {
    console.log("ini data", data);
  }, [data]);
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
      <div
        className={`${
          open ? "md:w-[25vw]" : "md:w-24"
        } hidden flex-col duration-500 rounded-tr-md rounded-br-md  md:flex min-h-screen pb-10 bg-gradient-to-b from-green-900 to-teal-900`}
      >
        <div
          className={`w-[100%] py-2 ${
            open ? "md:px-5" : "px-0"
          } items-start  rounded-tr-md rounded-br-md content-center flex-col justify-evenly ${
            open ? "pt-5" : "pt-10"
          }  flex`}
        >
          <div
            className={`${
              open ? "h-28" : "h-12"
            } w-full  flex-row justify-between  content-center items-center flex`}
          >
            <div
              className={`${
                open ? "w-1/2 " : "w-full"
              } flex justify-center items-center`}
            >
              <img
                src={open ? "/logo.png" : "/logo.png"}
                className={`${
                  open ? "w-3/4" : "w-1/2"
                } shadow-green-500/50 drop-shadow-[0_0_10px_rgba(0,120,0,0.5)]`}
              />
            </div>
            <div
              className={`${
                open ? "w-full text-xl text-white" : "hidden"
              } flex flex-col items-center justify-start text-start`}
            >
              <div className="text-start">
                <h1 className="text-xl font-bold  bg-clip-text bg-gradient-to-r from-teal-400 to-white shadow-lg shadow-teal-500/50 hover:shadow-2xl hover:text-teal-200 transition-all duration-500 transform hover:scale-110">
                  SMK SPP LAMPUNG
                </h1>
              </div>
            </div>
          </div>
        </div>

        <div className={`pt-5 ${open ? "flex" : "hidden"} px-5`}>
          <div className="bg-green-950/40  backdrop-blur-sm rounded-lg w-full py-2 border border-green-700/30">
            <div className="grid grid-cols-3 gap-2 px-3 ">
              <div className="text-md text-green-300 flex justify-start text-start items-center">
                Last Updated{" "}
              </div>
              <div className="text-md mx-1  text-white flex justify-start text-center items-center">
                :
              </div>
              <div className="text-md  text-white flex justify-start text-end items-center">
                {currentTime}
              </div>
            </div>
          </div>
        </div>
        <ul
          className={`menu gap-y-5 flex flex-col w-[100%]  ${
            open ? "items-end relative px-5" : "items-center"
          }  content-center justify-between md:mt-10 lg:mt-8`}
        >
          {data &&
            data.map((item, index) => (
              <li
                key={index}
                onClick={() => {
                  handleButtonClick(`${item.path}`);
                  const route = item.name.toLowerCase();
                  navigate(`/${route}`);
                }}
                className={`flex flex-row ${
                  open
                    ? "md:w-[100%] lg:pl-8 pl-5 relative rounded-[10px]"
                    : "md:w-[60%]"
                } content-center  items-center ${
                  open
                    ? "md:py-7 justify-evenly"
                    : "md:py-7  rounded-full mt-3 justify-center"
                } md:h-6  ${
                  activeButton === item.name &&
                  activeButton !== "Profile" &&
                  open
                    ? "bg-green-500  "
                    : activeButton === item.name &&
                      activeButton !== "Profile" &&
                      !open
                    ? "bg-green-500"
                    : ""
                } cursor-pointer`}
              >
                <div
                  className={`text-3xl ${
                    activeButton === item.name ? "text-white" : "text-white"
                  }`}
                >
                  <IconRendered iconSet="bi" iconName={item.icon} />
                </div>
                <div
                  className={`w-full pl-5 ${open ? "md:flex" : "md:hidden"}`}
                >
                  <h1 className={`text-2xl z-[1] text-white `}>{item.name}</h1>
                </div>
              </li>
            ))}
          <li
            onClick={() => {
              handleButtonClick(`/dashboard`);
              const route = "dashboard";
              navigate(`/${route}`);
            }}
            className={`flex flex-row ${
              open
                ? "md:w-[100%] lg:pl-8 pl-5 relative rounded-[10px]"
                : "md:w-[60%]"
            } content-center  items-center ${
              open
                ? "md:py-7 justify-evenly"
                : "md:py-7  rounded-full mt-3 justify-center"
            } md:h-6  ${
              activeButton === "Dashboard" && activeButton !== "Profile" && open
                ? "bg-green-500"
                : activeButton === "Dashboard" &&
                  activeButton !== "Profile" &&
                  !open
                ? "bg-green-500"
                : ""
            } cursor-pointer`}
          >
            <div
              className={`text-3xl ${
                activeButton === "Dashboard" ? "text-white" : "text-[#cbcbcb]"
              }`}
            >
              <BiSolidWidget />
            </div>
            <div className={`w-full pl-5 ${open ? "md:flex" : "md:hidden"}`}>
              <h1
                className={`text-2xl z-[1]  ${
                  activeButton === "Dashboard" ? "text-white" : "text-[#cbcbcb]"
                } `}
              >
                {"Dashboard"}
              </h1>
            </div>
          </li>
          <li
            onClick={() => {
              handleButtonClick(`/monitoring`);
              const route = "monitoring";
              navigate(`/${route}`);
            }}
            className={`flex flex-row ${
              open
                ? "md:w-[100%] lg:pl-8 pl-5 relative rounded-[10px]"
                : "md:w-[60%]"
            } content-center  items-center ${
              open
                ? "md:py-7 justify-evenly"
                : "md:py-7  rounded-full mt-3 justify-center"
            } md:h-6  ${
              activeButton === "Monitoring" &&
              activeButton !== "Profile" &&
              open
                ? "bg-green-500"
                : activeButton === "Monitoring" &&
                  activeButton !== "Profile" &&
                  !open
                ? "bg-green-500"
                : ""
            } cursor-pointer`}
          >
            <div
              className={`text-3xl ${
                activeButton === "Monitoring"
                  ? "text-[#ffffff]"
                  : "text-[#cbcbcb]"
              }`}
            >
              <TiDeviceDesktop />
            </div>
            <div className={`w-full pl-5 ${open ? "md:flex" : "md:hidden"}`}>
              <h1
                className={`text-2xl z-[1] ${
                  activeButton === "Monitoring"
                    ? "text-[#ffffff]"
                    : "text-[#cbcbcb]"
                } `}
              >
                {"Monitoring"}
              </h1>
            </div>
          </li>
          <li
            onClick={() => {
              handleButtonClick(`/controlling`);
              const route = "controlling";
              navigate(`/${route}`);
            }}
            className={`flex flex-row ${
              open
                ? "md:w-[100%] lg:pl-8 pl-5 relative rounded-[10px]"
                : "md:w-[60%]"
            } content-center  items-center ${
              open
                ? "md:py-7 justify-evenly"
                : "md:py-7  rounded-full mt-3 justify-center"
            } md:h-6  ${
              activeButton === "Controlling" &&
              activeButton !== "Profile" &&
              open
                ? "bg-green-500"
                : activeButton === "Controlling" &&
                  activeButton !== "Profile" &&
                  !open
                ? "bg-green-500"
                : ""
            } cursor-pointer`}
          >
            <div
              className={`text-3xl ${
                activeButton === "Controlling"
                  ? "text-[#ffffff]"
                  : "text-[#cbcbcb]"
              }`}
            >
              <VscSourceControl />
            </div>
            <div className={`w-full pl-5 ${open ? "md:flex" : "md:hidden"}`}>
              <h1
                className={`text-2xl z-[1] ${
                  activeButton === "Controlling"
                    ? "text-[#ffffff]"
                    : "text-[#cbcbcb]"
                } `}
              >
                {"Controlling"}
              </h1>
            </div>
          </li>
        </ul>
        <div className="h-full flex justify-end flex-col px-5">
          <div
            onClick={(e) => {
              e.preventDefault();
              handleLogOut();
            }}
            className="w-full flex px-6 py-5 border-t-2 border-t-green-700 text-gray-300 hover:text-white duration-300  cursor-pointer"
          >
            <div className={`text-3xl `}>
              <CgLogOut />
            </div>
            <div className={`w-full pl-5 ${open ? "md:flex" : "md:hidden"}`}>
              <h1 className={`text-2xl `}>Log Out</h1>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default Sidebar;
