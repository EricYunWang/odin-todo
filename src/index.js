import "./styles.css";
import { projectManager } from "./projectManage.js";
import {render} from "./render.js";
import "./addProjectBtn.js"
import "./addTodoBtn.js"
import { defaultProject } from "./defaultProject.js";


defaultProject();
projectManager.setFirstAsActive();

render();
