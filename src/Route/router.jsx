
import {
  createBrowserRouter,

} from "react-router";
import Root from "../Layouts/Root";
import Home from "../Home/Home";
import AboutMe from "../Home/AboutMe";
import Skills from "../Home/Skills";
import Contact from "../Home/Contact";
import Education from "../Home/Education";
import Experience from "../Components/Experience";
import Projects from "../Home/Projectes";
import ProjectDetails from "../Components/ProjectDetails";


const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/about',
        Component: AboutMe,
      },
      {
        path: '/skills',
        Component: Skills,
      },
      {
        path: '/education',
        Component: Education,
      },
      {
        path: '/experience',
        Component: Experience,
      },
      {
        path: '/projects',
        Component: Projects,
      },
      {
        path: '/projects/:id',
        Component: ProjectDetails,
      },
      {
        path: '/contact',
        Component: Contact,
      },

    ]
  },
]);

export default router;