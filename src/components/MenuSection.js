import React, { useState } from "react";
import { LuVegan } from "react-icons/lu";
import { MdOutlineRestaurant } from "react-icons/md";
import {
  FaChevronDown,
  FaChevronUp,
  FaFacebookF,
  FaInstagram,
  FaTripadvisor,
} from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
const image1 = "data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20320%20180%22%3E%3Crect%20width=%22320%22%20height=%22180%22%20fill=%22%23e2e8f0%22/%3E%3C/svg%3E";

const MenuSection = ({ title, menuData }) => {
  const [openCategories, setOpenCategories] = useState([]);

  const toggleCategory = (category) => {
    setOpenCategories((prev) =>
      prev.includes(category)
        ? prev.filter((cat) => cat !== category)
        : [...prev, category]
    );
  };

  const itemsWithImages = [
    "Biftek në gurë",
    "Specialitet mishi për 2 persona",
    "Brinjë Viçi",
    "Biftek Viçi",
  ];

  return (
    <div className="mb-12">
      <h2
        data-aos="fade-down"
        className="text-3xl sm:text-4xl font-cormorant text-[#114A4E] text-center mb-8"
      >
        {title}
      </h2>
      {menuData.map((section) => (
        <div key={section.category} className="mb-8" data-aos="zoom-in">
          <div
            className="relative text-[#F5F5F5] bg-[#CDAB61] rounded-tl-xl rounded-tr-xl shadow-lg overflow-hidden cursor-pointer"
            onClick={() => toggleCategory(section.category)}
          >
            <div className="relative h-48 sm:h-64">
              <img
                src={section.image}
                alt={section.category}
                className="w-full h-full object-cover opacity-[0.8]"
              />
              <div
                className="absolute inset-0 flex items-center justify-between px-6"
                style={{
                  background:
                    "linear-gradient(0deg, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.4))",
                }}
              >
                <h3 className="text-2xl sm:text-3xl font-cormorant">
                  {section.category}
                </h3>
                {openCategories.includes(section.category) ? (
                  <FaChevronUp className="text-[#F5F5F5] text-xl" />
                ) : (
                  <FaChevronDown className="text-[#F5F5F5] text-xl" />
                )}
              </div>
            </div>
          </div>
          <AnimatePresence>
            {openCategories.includes(section.category) && (
              <motion.div
                key={section.category}
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: "easeInOut" }}
              >
                <div className="bg-[#B01F40] rounded-b-xl shadow-lg p-6 space-y-4">
                  {section.dec && (
                    <p className="text-lg text-[#F5F5F5] font-cormorant italic mb-4">
                      {section.dec}
                    </p>
                  )}
                  {section.items.map((item, index) => (
                    <div key={index}>
                      <div
                        data-aos="fade-up"
                        className="flex flex-col sm:flex-row sm:justify-between sm:items-start bg-[#70132B] rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-4 w-full">
                          <div className="flex flex-col mt-2 sm:mt-0 self-center sm:self-start">
                            <div className="flex items-center space-x-2 flex-col sm:flex-row">
                              {item.icon && (
                                <span className="text-[#F5F5F5] text-2xl mb-2 sm:mb-0">
                                  {item.icon}
                                </span>
                              )}
                              <div>
                                <h4 className="text-xl text-center sm:text-start text-[#F5F5F5] font-cormorant uppercase font-semibold">
                                  {item.name}
                                </h4>
                                {item.name1 && (
                                  <h4 className="text-lg text-center sm:text-start text-[#CDAB61] font-cormorant italic">
                                    {item.name1}
                                  </h4>
                                )}
                              </div>
                            </div>
                            <p className="text-sm text-center sm:text-start text-[#F5F5F5] font-roboto mt-1 leading-relaxed">
                              {item.description}
                            </p>
                            {item.nameAl && (
                              <div className="flex items-center space-x-2 mt-3 flex-col sm:flex-row">
                                {item.icon && (
                                  <span className="text-[#F5F5F5] text-2xl mb-2 sm:mb-0">
                                    {item.icon}
                                  </span>
                                )}
                                <h4 className="text-xl text-center sm:text-start text-[#F5F5F5] font-cormorant font-semibold">
                                  {item.nameAl}
                                </h4>
                              </div>
                            )}
                            {item.descriptionAl && (
                              <p className="text-sm text-center sm:text-start text-[#F5F5F5] font-roboto mt-1 leading-relaxed">
                                {item.descriptionAl}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className="text-lg font-roboto font-bold text-[#70132B] bg-[#F5F5F5] px-4 py-2 rounded-lg sm:flex-shrink-0 mt-3 sm:mt-0 self-center sm:self-start shadow-sm">
                          {item.price}
                        </span>
                      </div>
                      {section.category === "Specialitet Vali Ranch" &&
                        itemsWithImages.includes(item.name) && (
                          <div className="flex-shrink-0 mb-4 sm:mb-0">
                            <img
                              src={item.img}
                              alt={item.name}
                              className="w-full h-52  object-cover rounded-lg"
                            />
                          </div>
                        )}

                      {item.name === "Biftek në gurë" &&
                        section.sectionDescription && (
                          <p className="text-sm text-[#F5F5F5] font-roboto mt-2 leading-relaxed">
                            {section.sectionDescription}
                          </p>
                        )}
                    </div>
                  ))}
                  {section.sectionDescription1 && (
                    <p className="text-sm text-[#F5F5F5] font-roboto mt-4 leading-relaxed">
                      {section.sectionDescription1}
                    </p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default MenuSection;
