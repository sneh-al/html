import { projects } from "./data.js";
const year = document.getElementById("year");
const projectContainer = document.getElementsByTagName("main")[0];

function renderCurrentYear() {
  const currentYear = new Date().getFullYear();
  year.innerText = currentYear;
}

function makeProject() {
  //get prijects and make project elements
  projects.forEach((project) => {
    const projectElement = document.createElement("article");
    projectElement.classList.add("card");
    projectElement.innerHTML = `<header>
                                  <img src=${project.image} alt=${project.title} />

                                </header>
                                <div>
                                   <h2 class="title">${project.title}</h2>
                                  <p class="text-primary">${project.description}</p>
                                  <a class="btn btn-primary"
                                  target="_blank"
                rel="noopener noreferrer"
                                  href=${project.link}>View Project
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-3">
                                        <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                  </svg>

                                  </a>
                                </div>`;

    projectContainer.appendChild(projectElement);
  });
}

//run main function
function main() {
  renderCurrentYear();
  makeProject();
}

main();
