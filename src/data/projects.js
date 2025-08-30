// Import project images
import plantImage from '../assets/plant-hand-sign-environmental-protection-web-icon-vect-sprout-vector-design-88953106.webp';
import todoImage from '../assets/130a1e32-f333-4e3b-80c0-db941f32af6e-cover.png';
import ChatAPP from '../assets/1688816274915.jpeg';

const projects = [
  {
    id: 1,
    title: "Plant Web",
    description:
      "A responsive and modern portfolio built with Basic javascript and Tailwind CSS,, reusable components, and smooth animations.",
    technologies: ["JavaScript", "Tailwind"],
    github: "https://github.com/Asad-dotcom/Plant-web",
    demo: "https://asad-plantweb-assignment093112.netlify.app",
    image: plantImage,
  },
  {
    id: 2,
    title: "ToDo App",
    description:
      "A Todo app is a simple task management tool that lets users create, organize, update, and delete tasks to keep track of their daily activities.",
    technologies: ["React", "Tailwind", "External Css Libary"],
    github: "https://github.com/Asad-dotcom/todo_app",
    demo: "https://asadm-todo-app.netlify.app/",
    image: todoImage,
  },
  {
    id: 3,
    title: "Chat Application",
    description:
      "Real-time chat app with authentication, private/group messaging, and responsive UI.",
    technologies: ["JavaScript", "LocalStortage", "BootStraps Css"],
    github: "https://github.com/Asad-dotcom/Chat_APP",
    demo: "https://chatappbyasad.netlify.app",
    image: ChatAPP,
  },
];

export default projects;
