import * as motion from "motion/react-client";
import TaskAnimation from "../assets/animations/TaskAnimation.json"
import Lottie from "lottie-react";
import LoginForm from "./partials/LoginForm";

export default function Auth() {
    return (
        <div className="flex flex-row justify-center items-center h-[95vh] my-auto overflow-hidden">
            <motion.div
                initial={{ opacity: 0, scale: 0 }} // Start with opacity 0 and scale 0
                animate={{ opacity: 1, scale: 1 }} // Animate to opacity 1 and scale 1
                transition={{
                    duration: 0.4, // Animation duration
                    scale: { type: "spring", visualDuration: 0.4, bounce: 0.5 }, // Spring animation for scale
                }}
                className="flex justify-center items-center flex-col w-full "
            >
                <Lottie animationData={TaskAnimation} loop={true}/>
            </motion.div>
            <div className="flex flex-col justify-center items-center w-full">
                <LoginForm />
            </div>
        </div>
    );
}