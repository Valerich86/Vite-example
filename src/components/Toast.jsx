import { useEffect, useState } from "react";

export const Toast = ({ setVisible, text, success=true }) => {
  useEffect(() => {
    console.log()
    const timer = setTimeout(() => {
      setVisible(false);
    }, 3000);
    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div
      className={`w-screen h-screen fixed inset-0 ${success ? "bg-green-400" : "bg-red-500"} 
      text-white flex justify-center items-center animate-toast z-10`}
    >
      <p className="animate-toast-p text-xl lg:text-2xl">{text}</p>
    </div>
  );
};
