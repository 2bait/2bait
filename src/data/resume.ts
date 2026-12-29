import { Resume } from "./types";

import education from "./resume/education";
import experiences from "./resume/experiences";
import expertise from "./resume/expertise";
import projects from "./resume/projects";
import publications from "./resume/publications";
import skills from "./resume/skills";
import about from "./resume/about";

const resume: Resume = {
  name: "Borut Ajdič",
  title: "Digital Transformation Consultant & Full Stack Developer",
  about : about,
  education: education,
  experiences:experiences,
  expertise: expertise,
  projects: projects,
  publications: publications,
  skills: skills
};

export default resume;