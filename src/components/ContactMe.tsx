import React from "react";
import useExpenses from "./useExpenses";

const ContactMe = () => {
  const { isLight,setIsLoading } = useExpenses();

  React.useEffect(() => {
     setIsLoading(true)
               setTimeout(() => {
          setIsLoading(false)
        }, 2000);
  },[])
  return (
    <div className="min-h-130 w-full">
      <form
        action=""
        className="flex flex-col gap-4 max-w-md mx-auto p-4 border border-gray-300 rounded-lg shadow-lg my-20"
      >
        <div>
          <label htmlFor="name">Name</label>{" "}
          <input
            type="text"
            name="name"
            id="name"
            placeholder="Yout name"
            className={isLight ? "textInput" : "textInputDark"}
          />
        </div>
        <div>
          <label htmlFor="email">Email</label>{" "}
          <input
            className={isLight ? "textInput" : "textInputDark"}
            type="email"
            name="email"
            id="email"
            placeholder="contactor@example.com"
          />
        </div>
        <div>
          <textarea
            className={
              isLight ? "textInput resize-none" : "resize-none textInputDark"
            }
            placeholder="your message here ..."
          ></textarea>
        </div>
        <div className="flex justify-end">
          <button
            className={
              isLight
                ? "btnLight bg-violet-600 p-2 rounded-3xl text-white font-bold"
                : "bg-violet-900 p-2 rounded-3xl text-white font-boldbtnDark "
            }
            type="submit"
          >
            Send Message
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactMe;
