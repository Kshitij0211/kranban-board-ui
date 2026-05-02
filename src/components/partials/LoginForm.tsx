import Lottie from "lottie-react";
import Wave from "../../assets/animations/wave.json";
import { Button, HRText, Label, TextInput } from "flowbite-react";
import { BsGoogle, BsTwitterX } from "react-icons/bs";
import { ImFacebook } from "react-icons/im";

export default function LoginForm() {

    return (
        <>
            <div className="flex flex-col justify-left items-center w-full h-full gap-y-4">
                <div>
                    <div className="text-3xl font-semibold flex flex-row gap-x-4">
                        <span className="">Welcome to Kranban! </span>
                        <Lottie className="size-10" animationData={Wave} loop={false} />
                    </div>
                    <div className="text-sm font-normal text-gray-700">Please sign in to your account and start your adventure</div>
                </div>
                <div className="flex flex-col justify-center items-center w-full h-full">
                    <form className="flex flex-col gap-4 w-[75%] relative">
                        <div className="mx-10 relative">
                            <Label htmlFor="username" className="peer-focus:text-red-500 peer-active:text-red-500 mb-2">Username</Label>
                            <TextInput className="w-full peer mt-2" id="username" type="text" placeholder="john.doe" required shadow />
                        </div>
                        <div className="mx-10">
                            <div className="mb-2 block">
                                <Label htmlFor="password" className="flex flex-row justify-between w-full">
                                    <span>Password</span>
                                    <span className="text-cyan-600 dark:text-cyan-500 cursor-pointer">Forgot Password?</span>
                                </Label>
                            </div>
                            <TextInput className="w-full" id="password" type="password" placeholder="••••••••••••" required shadow />
                        </div>
                        {/* <div className="flex items-center gap-2 mx-10">
                            <Checkbox id="agree" />
                            <Label htmlFor="agree" className="flex font-normal">
                                I agree with the&nbsp;
                                <Link to="#" className="text-cyan-600 font-medium hover:underline dark:text-cyan-500">
                                    terms and conditions
                                </Link>
                            </Label>
                        </div> */}
                        <Button type="submit" className="mx-10 cursor-pointer">Sign in</Button>
                        <div className="mx-10 flex justify-center">
                            <div className="block">
                                <Label htmlFor="register" className="w-full font-normal">
                                    New to our account?&nbsp;
                                    <span className="text-cyan-600 hover:underline cursor-pointer dark:text-cyan-500">
                                        Create an account
                                    </span>
                                </Label>
                            </div>
                        </div>
                        <HRText text="Or Contiue With" className="mx-10 font-light bg-black/55" />
                        <div className="flex flex-row justify-center items-center gap-x-4 mx-10 *:cursor-pointer">
                            <Button
                                className="bg-sky-800 text-sky-50 hover:bg-sky-700 p-6 rounded-full
                                active:ring-blue-300 visited:ring-blue-300 focus:ring-blue-300">
                                <ImFacebook />
                            </Button>
                            <Button
                                className="bg-black text-white hover:bg-gray-900 p-6 rounded-full
                                active:ring-gray-500 visited:ring-gray-500 focus:ring-gray-500">
                                <BsTwitterX />
                            </Button>
                            <Button
                                className="bg-red-900 text-red-50 hover:bg-red-800 p-6 rounded-full 
                                active:ring-red-300 visited:ring-red-300 focus:ring-red-300">
                                <BsGoogle />
                            </Button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}