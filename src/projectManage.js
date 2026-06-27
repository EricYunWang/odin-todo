export class projectManage{
    constructor(){
        this.projects = [];
        this.active = null;
    }
    setActiveProject(project){
        this.active = project;
    }
    getActiveProject(){
        return this.active;
    }
    addProject(project){
        this.projects.push(project);
        this.active = project;
    }
    removeProject(project){
        this.projects = this.projects.filter(item => item !== project);
    }
    getProjects(){
        return this.projects;
    }
}
export const projectManager = new projectManage();
