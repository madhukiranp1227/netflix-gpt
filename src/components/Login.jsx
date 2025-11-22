import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
    const [isSignInForm, setIsSignInForm] = useState(true);
    const toggleSignInForm = () => {
        setIsSignInForm(!isSignInForm);
    };
    return (
        <div>
            <Header />
            <div className="absolute top-0 left-0 w-full ">
                <img
                    className="w-full h-full object-cover"
                    src="https://assets.nflxext.com/ffe/siteui/vlv3/fc164b4b-f085-44ee-bb7f-ec7df8539eff/d23a1608-7d90-4da1-93d6-bae2fe60a69b/IN-en-20230814-popsignuptwoweeks-perspective_alpha_website_large.jpg"
                />
            </div>
            <form className=" relative w-3/12 p-12 bg-black bg-opacity-80 mx-auto text-white mt-24  rounded-lg bg-opacity-80">
                <h1 className="font-bold text-3xl py-4 ">
                    {isSignInForm ? "SignIn" : "SignUp"}
                </h1>
                {!isSignInForm && (
                    <input
                        type="text "
                        placeholder="Full Name"
                        className="p-4 my-4 w-full bg-gray-700"
                    />
                )}
                <input
                    type="email"
                    placeholder="Email Address"
                    className="p-4 my-4 w-full bg-gray-700"
                />

                <input
                    type="password"
                    placeholder="password"
                    className="p-4 my-4 w-full bg-gray-700"
                />

                <button className=" p-4 my-6 block  bg-red-700 w-full ">
                    {isSignInForm ? "SignIn" : "SignUp"}
                </button>
                <p className="py-4 cursor-pointer" onClick={toggleSignInForm}>
                    {isSignInForm
                        ? " New to Netflix? Signup Up Now"
                        : "Already registered sign in now "}
                </p>
            </form>
        </div>
    );
};

export default Login;
