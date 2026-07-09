import GmailService from "./gmail";
import EmailComposer from "./groq";

class Send{
    //takes in an array and sends to each person


    constructor(){
        this.gmail= new GmailService();
        this.ai= new EmailComposer();

    }
    async email(accessToken, to_array, subject, message){
        try{
        for(let to of to_array){
            const {success, error}=await this.gmail.sendEmail(accessToken,to,subject,message);
            if (!success){
                alert(`Had a problem sending an email to ${to}`);
                throw error;
            }
        }
    }catch(error){
        console.log(error.message);

    }
    }

}

export default Send;