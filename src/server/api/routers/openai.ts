import { z } from "zod";

import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";
import { getOpenAIResponse } from "../../fetchOpenai";

export const openAIRouter = createTRPCRouter({
    getTravels: publicProcedure
    .input(z.object({ interest: z.string() }))
    .query(async ({ input }) => {
        const data = await getOpenAIResponse(input.interest)
        console.log(data)
        return {
            greeting: `Hello ${input.interest}`,
        };
    }),
});


