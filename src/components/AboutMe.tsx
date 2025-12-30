import React from "react";
import useExpenses from "./useExpenses";
import myPic from "../assets/myPic.jpg";
const AboutMe = () => {
  const { isLight } = useExpenses();
  const myProjects = [
    {
      name: "SUHAYA EX-TRA",
      technologies: "React TS tailwind CSS",
      description: `this project as it name shows is a todo list app its the first I created it to improve my leaning experiences by trying and implementing what I've learned before
      
      In this project ive used some techniques like Charts, using Reducer hook for managing states,Dark and light mode ,state management and soon`,
      link: "suhaya-ex-tra.netlify.app",
      linkName: "SUHAYA EX-TRA",
      sourceCode: "https://github.com/Suhaya11/expense-tracker",
    },
    {
      name: "suhaya todo",
      technologies: "React Ts tailwind css ",
      description:
        "This is a first project that ive used React ts before im using React js  in this project user can add Task, mark them as completed and delete them and user can switch b/w light and dark mode ive use local Storage for persitant data holding if you want you can check is out here ",
      link: "suhaya-todo.netlify.app",
      linkName: "suhaya todo ",
      sourceCode: "https://github.com/Suhaya11/suhaya-todo",
    },
  ];

  return (
    <div className={isLight ? "min-h-150 " : "min-h-150  text-gray-200"}>
      <div className="mt-2">
        <h1 className="font-bold text-center">About me</h1>
        <div className="flex justify-center min-w-10 min-h-30">
          <img
            className="border w-100 h-100 rounded-full object-cover"
            loading="lazy"
            src={myPic}
            alt="suhaya's picture"
          />
        </div>
        <h2 className="my-3 font-bold text-center">Sulaiman haladu yau</h2>
        <p className="m-2 font-semibold">
          My name is{" "}
          <abbr className="decoration-neutral-50" title="Sulaiman haladu yau">
            {" "}
            SUHAYA
          </abbr>{" "}
          I'm a junior frontend web developer with some experience is HTML CSS
          JS REACT.JS/TS tailwind css and other frontend technologies{" "}
        </p>
        <p className="p-2">
          On my way of learning frontend web developement I've worked on
          different projects which I'll List some of the below with there links
          and short explanation on them and technologies i used to build them{" "}
        </p>

        <h1 className="font-bold text-center  my-2 border-b">My projects</h1>
        <div className="mb-4">
          {myProjects.map((project) => (
            <div className="my-6 border-b">
              <div className="text-center  my-3 font-bold">{project.name}</div>
              <div>
                <span className="font-bold m-2">Techonologies</span>
                <span>{project.technologies}</span>
              </div>
              <div>
                <span className="font-bold  m-2 inline-block">
                  {" "}
                  Description{" "}
                </span>{" "}
                <p className="m-2">{project.description}</p>
              </div>
              <div>
                <span className="font-bold m-2">Link:</span>{" "}
                <span>
                  <a href={project.link} className="underline text-blue-900">
                    {project.linkName}
                  </a>
                </span>
              </div>
              <div>
                <span className="font-bold m-2">Source code:</span>{" "}
                <span>
                  <a
                    className="text-blue-900 underline"
                    href={project.sourceCode}
                  >
                    GitHub
                  </a>
                </span>
              </div>
            </div>
          ))}{" "}
        </div>
      </div>
    </div>
  );
};

export default AboutMe;
