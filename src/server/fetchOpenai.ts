/**
 * This is the client-side entrypoint for your tRPC API. It is used to create the `api` object which
 * contains the Next.js App-wrapper, as well as your type-safe React Query hooks.
 *
 * We also create a few inference helpers for input and output types.
 */

import { env } from "process";
/** Openai Query */

export const getOpenAIResponse = async (interest: string) => {
  const gptUrl = env.GPTAPI_ENDPOINT || ''
  const data = {
    prompt: buildQuery(interest),
    max_tokens: 60,
    n: 1,
    stop: '\n',
    temperature: 0.5,
  };

  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${env.OPENAI_API_KEY}`,
  };

  const response = await (await fetch(gptUrl, {
    headers,
    body: JSON.stringify(data)
  })).json();

  console.log('RESPONSE', response)
  return response;
};

const buildQuery = (interest: string) => {
  return `
      I'm going to ask you about places I should travel to based on my travel interest. 
      Follow these intructions about how should deliver your ansers; the instructions will 
      follow the word instruction and a colon and my travel interest will folow the word 
      interest with a colon.
      Instruction:
      - only give a list of places, towns, cities, and areas.
      - format your text like this: equal sign follow by the 
      name of the place, an equal sign follow by a short description 
      of the place, an equal sign follow by a long description about 
      5 sentences of why you think this place is good for me based 
      on my interest, then end with an asterisk sign
      - each place should have its own asterisk bullet point
      - If whatever I give you in the interest part does not 
      result in you finding me a place, just return me a text 
      that says "error". Make sure to text back "error" if 
      you cannot list me a place
      Interest:
      ${interest}
  `
}