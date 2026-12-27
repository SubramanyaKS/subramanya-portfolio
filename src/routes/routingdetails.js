import { lazy } from "react";
import Header from "../pages/Header";

const About = lazy(() => import("../pages/About"));
const Education = lazy(() => import("../pages/Education"));
const Projects = lazy(() => import("../pages/Projects"));
const Experience = lazy(() => import("../pages/Experience"));
const Skills = lazy(() => import("../pages/Skills"));
const Contact = lazy(() => import("../pages/Contact"));

const routingdetails = [
  { id: 1, path: "/", element: Header },
  { id: 2, path: "/about", element: About },
  { id: 3, path: "/education", element: Education },
  { id: 4, path: "/project", element: Projects },
  { id: 5, path: "/experience", element: Experience },
  { id: 6, path: "/skills", element: Skills },
  { id: 7, path: "/contact", element: Contact },
];

export default routingdetails;
