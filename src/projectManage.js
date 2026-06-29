
export class projectManage{
    constructor(){
        this.projects = [];
        this.active = null;
    }
    setActiveProject(project){
        this.active = project;
    }
    setFirstAsActive(){
        this.active = this.projects[0];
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
    removeProjectId(idToRemove){
        this.projects = this.projects.filter(project => project.id !== idToRemove);
    }
    getProjects(){
        return this.projects;
    }
}
export const projectManager = new projectManage();
