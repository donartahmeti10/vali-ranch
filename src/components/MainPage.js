import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaTripadvisor } from "react-icons/fa";
const logo = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bg = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
const bg1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";
// import bg2 from "../assets/bg2.jpeg";
import MenuSection from "./MenuSection";
import {
  foodMenuData,
  drinkMenuData,
  winesMenuData,
  kidsMenuData,
} from "./MenuData";
import { motion, AnimatePresence } from "framer-motion";
const background = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const MainPage = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  return (
    <div className="min-h-screen overflow-hidden bg-[#ffffff]">
      <div
        className="relative w-full py-12"
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-black/80"></div>
        <div className="relative flex flex-col justify-start items-center mb-6 pl-3">
          <div data-aos="flip-right" className="flex justify-start">
            <img
              src={logo}
              alt="Bones Restaurant Logo"
              className="w-80 h-48 mb-9 object-cover"
            />
          </div>
          <h1
            data-aos="fade-down"
            className="text-4xl sm:text-5xl font-cormorant text-[#F5F5F5] text-center !mb-4 block"
          >
            Menu
          </h1>
          <h2
            data-aos="fade-down"
            className="text-[35.5px] font-cormorant text-[#F5F5F5] text-center !mb-4 block"
          >
            Vali Ranch Resort
          </h2>
          <p
            data-aos="fade-down"
            className="text-1xl sm:text-1xl font-cormorant text-[#F5F5F5] text-center !mb-10 block max-w-4xl "
          >
            Welcome to a place where tradition meets taste and every dish
            reflects our passion for excellence. At Vali Ranch Resort, we don’t
            just serve meals — we craft unforgettable moments.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto menu-container py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8">
          <div>
            <div
              data-aos="fade-right"
              onClick={() => toggleMenu("food")}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <div className="relative h-64">
                <img
                  src={bg}
                  alt="Food Menu"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/80 to-black/40">
                  <h2 className="text-[26.5px] font-cormorant text-[#F5F5F5]">
                    Food Menu / Menu Ushqimi
                  </h2>
                </div>
              </div>
            </div>
            <AnimatePresence>
              {openMenu === "food" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <MenuSection
                    title="Food Menu / Menu Ushqimi"
                    menuData={foodMenuData}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <div
              data-aos="fade-left"
              onClick={() => toggleMenu("drinks")}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
            >
              <div className="relative h-64">
                <img
                  src="https://example.invalid"
                  alt="Beverages Menu"
                  className="w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-t from-black/80 to-black/40">
                  <h2 className="text-[26.5px] font-cormorant text-[#F5F5F5]">
                    Drinks / Pijet
                  </h2>
                </div>
              </div>
            </div>
            <AnimatePresence>
              {openMenu === "drinks" && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <MenuSection
                    title="Drinks Menu / Menu Pijeve"
                    menuData={drinkMenuData}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <footer className="mt-12 pt-8 text-[#B01F40] font-cormorant flex border-t">
          <div className="flex flex-col sm:flex-row justify-between items-start text-start sm:text-center space-y-6 sm:space-y-0 sm:space-x-8 px-4 w-full">
            <div className="flex-1 mb-6 sm:mb-0">
              <p className="text-xl font-semibold text-[#B01F40]">Contact</p>
              <p className="text-lg">+000 000 000</p>
              <div className="flex justify-start sm:justify-center items-center space-x-4 mt-2">
                <a
                  href="https://example.invalid"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaFacebookF className="w-6 h-6 text-[#B01F40]  transition-colors" />
                </a>
                <a
                  href="https://example.invalid"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaInstagram className="w-6 h-6 text-[#B01F40]  transition-colors" />
                </a>
                <a
                  href="https://example.invalid"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaTripadvisor className="w-6 h-6 text-[#B01F40]  transition-colors" />
                </a>
              </div>
            </div>

            <div className="flex-1 mb-6 sm:mb-0">
              <p className="text-xl font-semibold text-[#B01F40]">Location</p>
              <p className="text-lg">
                Gjilan Magj. Gjilan-Bujanoc
                <br />
                Gjilan 60000
              </p>
            </div>

            <div className="flex-1 mb-6 sm:mb-0">
              <p className="text-xl font-semibold text-[#B01F40]">Open Hours</p>
              <p className="text-lg">Mon - Sun</p>
              <p className="text-lg">9:00 AM - 11:00 PM</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default MainPage;
