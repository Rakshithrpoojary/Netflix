import React, { useRef, useState } from "react";
import {
  MdArrowDropDown,
  MdKeyboardArrowRight,
  MdKeyboardArrowLeft,
} from "react-icons/md";
import { FiPlus } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";

function Loginpage() {
  const [openindex, setIndex] = useState();
  const movies = [
    "dude.jpg",
    "bison.jpg",
    "idlikadai.jpg",
    "jollyllb.jpg",
    "kurukshetra.jpg",
    "og.jpg",
    "saiyara.jpg",
    "st.jpg",
    "wwe.jpg",
  ];
  const morereasons = [
    {
      title: "Enjoy on your TV",
      description:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    },
    {
      title: "Enjoy on your TV",
      description:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    },
    {
      title: "Enjoy on your TV",
      description:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    },
    {
      title: "Enjoy on your TV",
      description:
        "Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more.",
    },
  ];
  const questions = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries and more – on thousands of internet-connected devices You can watch as much as you want, whenever you want, without a single ad – all for one low monthly price. There's always something new to discover, and new TV shows and movies are added every week!",
    },
    {
      question: "How much does Netflix cost?",
      answer:
        "Watch Netflix on your smartphone, tablet, Smart TV, laptop, or streaming device, all for one fixed monthly fee. Plans range from ₹149 to ₹649/month.",
    },
    {
      question: "Where can i watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.You can also download your favourite shows with the iOS or Android app. Use downloads to watch while you're on the go and without an internet connection. Take Netflix with you anywhere.",
    },
  ];
  const ref = useRef();

  const scrollSlide = (direction) => {
    if (ref.current) {
      const scrollAmount = direction === "right" ? 200 : -200;
      ref.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      //   checkScrollPosition();
    }
  };

  //   const checkScrollPosition = () => {
  //     if (ref.current) {
  //       const { scrollLeft, scrollWidth, clientWidth } = ref.current;

  //       const atStart = scrollLeft === 0;
  //       const atEnd = scrollLeft + clientWidth >= scrollWidth;

  //       console.log("At Start:", atStart);
  //       console.log("At End:", atEnd);
  //     }
  //   };
  const openQuestions = (index) => {
    if (index === openindex) {
      setIndex();
    } else {
      setIndex(index);
    }
  };
  return (
    <div className="bg-[url(netflix-banner.jpg)] w-full bg-no-repeat relative h-screen bg-center bg-cover overflow-x-hidden">
      <div className="absolute inset-0 bg-black/70 border  w-screen h-full scrollbar-hide">
        <section className="scrollbar-hide max-w-[1170px] h-screen overflow-scroll w-full  mx-auto bg-transparent">
          <header className="w-full grid md:grid-cols-[75%_auto] relative top-0 grid-cols-[55%_auto] items-center px-2">
            <img src="logo.png" className="md:w-[200px] w-[100px]" />
            <div className="grid grid-cols-2 gap-2 items-center p-2">
              <div className=" p-1 border font-bold  rounded-md items-center gap-2 flex text-white">
                <svg
                  viewBox="0 0 16 16"
                  width="16"
                  height="16"
                  data-icon="LanguagesSmall"
                  data-icon-id=":R8pbamkqlalalap6:"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  role="img"
                >
                  <path
                    fill="currentColor"
                    fill-rule="evenodd"
                    d="M10.77 5.33 10.5 6 9.34 8.94l-.57 1.44L7.33 14h1.78l.73-1.97h3.58l.74 1.97H16l-3.43-8.67zm-.15 4.6-.24.63h2.51l-1.26-3.35zm-1.1-5.09.1-.19h-3.2V2h-1.5v2.65H.55V6h3.77A11 11 0 0 1 0 10.43c.33.28.81.8 1.05 1.16 1.5-.91 2.85-2.36 3.88-4.02v5.1h1.49V7.52q.6.95 1.33 1.8l.57-1.43a12 12 0 0 1-1.34-1.9h2.09z"
                    clip-rule="evenodd"
                  ></path>
                </svg>
                <label htmlFor="dropdown" className="md:hidden block">
                  <MdArrowDropDown />
                </label>
                <select id="dropdown" className="hidden md:block">
                  <option className="hidden">English</option>
                </select>
              </div>
              <button className="p-1 rounded-md bg-red-600 text-white font-bold">
                Sign in
              </button>
            </div>
          </header>
          <section className="text-white w-full mt-20  flex flex-col  gap-3  bg-linear-to-b from-transpernt  to-[#0A0F25]">
            <div className="mx-auto max-w-xl w-full">
              <h1 className="font-bold text-4xl  md:text-6xl text-center">
                Unlimited movies, shows, and more
              </h1>
              <h4 className="font-bold text-xl my-5 text-center">
                Starts at ₹149. Cancel at any time.
              </h4>
              <h5 className="font-semibold text-center">
                Ready to watch? Enter your email to create or restart your
                membership.
              </h5>
              <div className="flex flex-col items-center justify-center md:flex-row gap-3 mt-3">
                <input
                  placeholder="Email Address"
                  className="border text-2xl p-3 rounded-md grow text-white"
                />
                <button className="inline-flex items-center  gap-2 bg-red-600 font-semibold justify-center text-2xl p-3 rounded-md">
                  Get Strated <MdKeyboardArrowRight className="font-bold" />
                </button>
              </div>
            </div>
          </section>
          <section className="w-full flex flex-col justify-center items-start py-20 shadow-5xl bg-linear-to-b from-[#0A0F25]  to-black">
            <div className="md:mx-auto px-10 max-w-4xl w-full">
              <h1 className="text-white text-xl mb-4 font-semibold">
                Trending Now
              </h1>
              <div className="flex justify-center items-center">
                <p
                  className="text-white bg-[#1A1A1A] h-30 mr-2 pt-10 w-20 rounded-md transition-colors hover:bg-[#333333] duration-200 text-2xl"
                  onClick={() => scrollSlide("left")}
                >
                  <MdKeyboardArrowLeft />
                </p>
                <div
                  ref={ref}
                  className="scrollbar-hide  flex  overflow-scroll bg-black gap-4 "
                >
                  {movies.map((img, index) => (
                    <img
                      className="bg-black w-30 h-40 md:w-60 md:h-60 rounded-md"
                      key={index}
                      src={`/${img}`}
                    />
                  ))}
                </div>

                <p
                  className="text-white text-2xl transition-colors hover:bg-[#333333] duration-100 bg-[#1A1A1A] h-30 ml-2 pt-10 w-20 rounded-md"
                  onClick={() => scrollSlide("right")}
                >
                  <MdKeyboardArrowRight />
                </p>
              </div>
            </div>
          </section>
          <section className="bg-black w-full flex flex-col items-center justify-center text-white px-5 gap-3">
            <h1 className="font-bold text-xl text-start">
              More reasons to join
            </h1>
            <div className="flex md:flex-row flex-col gap-4">
              {morereasons.map(({ title, description }, index) => (
                <div className="md:h-80 md:w-50  flex gap-3 flex-col  h-50 p-3 bg-linear-to-r rounded-xl from-[#1A1F40] to-[#1D1529]">
                  <h1 className="text-xl font-bold">{title}</h1>
                  <p className="text-[#BCBAC1] text-lg">{description}</p>
                </div>
              ))}
            </div>
          </section>
          <section className="bg-black px-5 w-full text-white flex flex-col items-center justify-center pb-10 pt-10">
            <h1 className="text-xl md:text-2xl font-bold mb-5">
              Frequently Asked Questions
            </h1>
            <div className="max-w-4xl w-full flex flex-col">
              {questions.map(({ question, answer }, index) => (
                <div className="p-1 flex flex-col gap-1">
                  <div
                    onClick={() => openQuestions(index)}
                    className="flex justify-between items-center p-3 cursor-pointer bg-[#414141] transition-colors hover:bg-[#333333] duration-300"
                  >
                    <p className=" text-2xl">{question}</p>
                    <p className="font-bold">
                      {index === openindex ? <RxCross2 /> : <FiPlus />}
                    </p>
                  </div>

                  <p
                    className={`bg-[#414141] p-1 text-2xl transition-all duration-300 overflow-hidden ${
                      index === openindex
                        ? "max-h-[300px] opacity-100"
                        : "max-h-0 opacity-0"
                    }`}
                  >
                    {answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <section></section>
        </section>
      </div>
    </div>
  );
}

export default Loginpage;
