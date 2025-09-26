import { connectToDB } from "@utils/database";
import Prompt from "@models/prompt";

export const POST = async (req) => {
    try {
        const { userId, prompt, tag } = await req.json();
        if (!userId || !prompt || !tag) {
            return new Response("Invalid input data.", { status: 400 });
        }

        await connectToDB();
        console.log("Database connected successfully");

        const newPrompt = new Prompt({
            creator: userId,
            prompt,
            tag,
        });

        await newPrompt.save();
        console.log("New prompt created successfully");

        return new Response(JSON.stringify(newPrompt), { status: 201 });
    } catch (error) {
        console.error("Error creating prompt:", error);
        return new Response("Failed to create a new prompt.", { status: 500 });
    }
};
