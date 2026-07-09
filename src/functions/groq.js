import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: import.meta.env.VITE_GROQ,
  dangerouslyAllowBrowser: true, 
});

class EmailComposer {
    async sendPrompt(prompts) {
        const string_prompt = JSON.stringify(prompts);
        try {
            const result = await groq.chat.completions.create({
                messages: [
                    {
                        role: "user",
                        content: `I want you to compose an email using prompts from this array ${string_prompt}, where the last element of the array is the latest prompt and the order gives the sequence of prompts. You must return an object string with {subject: ..., message: ...} the latest prompt is like modifications.`,
                    },
                ],
                model: "openai/gpt-oss-20b",
            });
const clean = result.choices[0].message.content.replace(/```json|```/g, "").trim();
const parsed = JSON.parse(clean);
            return parsed;
        } catch (e) {
            console.log(e);
        }
    }
}

export default EmailComposer;