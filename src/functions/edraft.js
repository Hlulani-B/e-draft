class eDraft{
    //when user clicks compose make sure to initialise array
    //and store it in local storage
    

    init(){
        localStorage.setItem("prompts", JSON.stringify([]));
    }

    addPrompt(prompt){
        const now = new Date();
        const time=now.toLocaleTimeString();
        const object={};
        const prompts=JSON.parse(localStorage.getItem("prompts"));
        object.time=time;
        object.prompt=prompt;
        prompts.push(object);
        localStorage.setItem("prompts", JSON.stringify(prompts));
       return prompts;
    }
    finalise(){
        localStorage.removeItem("prompts");
    }
    
}

export default eDraft;