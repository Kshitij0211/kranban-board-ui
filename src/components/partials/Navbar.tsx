import { Avatar, Navbar, Dropdown, Modal, Button, DropdownItem, DropdownHeader, DropdownDivider, NavbarCollapse, NavbarToggle, NavbarBrand, ModalHeader, ModalFooter, ModalBody } from "flowbite-react";
import logo from "../../assets/logo.png";
import { useState } from "react";
import { AiFillMoon, AiFillSun } from "react-icons/ai";
import { useThemeMode } from "flowbite-react";
import Stepper from "./Stepper";
import { CustomFlowbiteTheme } from "flowbite-react/types";

export function NavbarComp() {
  const [darkTheme, setDarkTheme] = useState(false);
  const { toggleMode } = useThemeMode();
  const [openModal, setOpenModal] = useState(false);

  const handleThemeChange = () => {
    toggleMode();
    setDarkTheme(!darkTheme);
  };

  const [currentStep, setCurrentStep] = useState(0);
  const NUMBER_OF_STEPS = 5;

  const goToNextStep = () =>
    setCurrentStep((prev) => (prev === NUMBER_OF_STEPS - 1 ? prev : prev + 1));
  const goToPreviousStep = () =>
    setCurrentStep((prev) => (prev <= 0 ? prev : prev - 1));

  const avatarCustomTheme: CustomFlowbiteTheme["avatar"] = {
    root: {
        initials: {
            "text": "font-bold text-lg text-white",
            "base": "relative inline-flex items-center justify-center overflow-hidden bg-emerald-700"
        }
    }
  };

  return (
    <Navbar fluid className="bg-gray-800">
      <NavbarBrand>
        <img
          src={logo}
          className="h-10 self-center whitespace-nowrap font-semibold invert"
        />
        <span className="self-center whitespace-nowrap text-2xl font-bold text-white">
          KRanBan Board
        </span>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarCollapse>
        <div className="flex flex-row gap-x-4 *:cursor-pointer">
          <svg
            className="my-auto h-6 w-6 text-gray-50 hover:text-sky-400 rounded-full transition-color hover:scale-125 delay-75  ease-in"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
            onClick={() => setOpenModal(true)}
          >
            <path
              fillRule="evenodd"
              d="M2 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10S2 17.523 2 12Zm9.008-3.018a1.502 1.502 0 0 1 2.522 1.159v.024a1.44 1.44 0 0 1-1.493 1.418 1 1 0 0 0-1.037.999V14a1 1 0 1 0 2 0v-.539a3.44 3.44 0 0 0 2.529-3.256 3.502 3.502 0 0 0-7-.255 1 1 0 0 0 2 .076c.014-.398.187-.774.48-1.044Zm.982 7.026a1 1 0 1 0 0 2H12a1 1 0 1 0 0-2h-.01Z"
              clipRule="evenodd"
            />
          </svg>
          <svg
            className="my-auto h-6 w-6 text-gray-50 hover:text-amber-400 transition-color hover:scale-125 delay-75  ease-in"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M12 5.365V3m0 2.365a5.338 5.338 0 0 1 5.133 5.368v1.8c0 2.386 1.867 2.982 1.867 4.175 0 .593 0 1.292-.538 1.292H5.538C5 18 5 17.301 5 16.708c0-1.193 1.867-1.789 1.867-4.175v-1.8A5.338 5.338 0 0 1 12 5.365ZM8.733 18c.094.852.306 1.54.944 2.112a3.48 3.48 0 0 0 4.646 0c.638-.572 1.236-1.26 1.33-2.112h-6.92Z"
            />
          </svg>
          <Dropdown
            label={<Avatar theme={avatarCustomTheme} placeholderInitials="KR" rounded />}
            arrowIcon={false}
            inline
            className="shadow-xl"
          >
            <DropdownHeader>
              <span className="block text-lg">Raj, Kshitij</span>
              <span className="block truncate text-sm font-medium text-slate-500 ">
                kshitij.raj@kranban.com
              </span>
            </DropdownHeader>
            <DropdownItem
              className="flex flex-row justify-between"
              onClick={handleThemeChange}
            >
              <span>Theme</span>
              {darkTheme === false ? <AiFillSun /> : <AiFillMoon />}
            </DropdownItem>
            <DropdownItem>Settings</DropdownItem>
            <DropdownDivider />
            <DropdownItem>Sign out</DropdownItem>
          </Dropdown>
        </div>
      </NavbarCollapse>
      <Modal
        size="12xl"
        dismissible
        show={openModal}
        onClose={() => setOpenModal(false)}
      >
        <ModalHeader>Terms of Service</ModalHeader>
        <ModalBody>
          
        </ModalBody>
        <ModalFooter className="flex flex-col">
        <Stepper currentStep={currentStep} numberOfSteps={NUMBER_OF_STEPS} />
          <br />
          <section className="flex gap-10">
            <Button
              onClick={goToPreviousStep}
              className="rounded-md text-white"
            >
              Previous step
            </Button>
            <Button
              onClick={goToNextStep}
              className="rounded-md text-white"
            >
              Next step
            </Button>
          </section>
        </ModalFooter>
      </Modal>
    </Navbar>
  );
}
