import { config } from 'dotenv';
import { PromptTemplate } from '@langchain/core/prompts';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';

config();

const model = new ChatGoogleGenerativeAI({
    model: "gemini-2.0-flash",
    apiKey: process.env.Gemini_Api_Key,
});

const promptTemplate = PromptTemplate.fromTemplate(
    "Tell me a joke about {topic}"
);

// Invoke means we are giving an input to our model and then getting final prompt in console.

     // await promptTemplate.invoke({ topic: 'debugging' })
     //     .then(response => { console.log(response.value) });
     // o/p : tell me a joke abt debugging.


// pipe means we are giving prompt directly to model not manually getting the prompt first n then feeding it to model

const chain = promptTemplate.pipe(model);

chain.invoke({ topic: 'debugging' })
    .then(response => { console.log(response) });

