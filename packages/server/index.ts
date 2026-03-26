import express from 'express';
import dotenv from 'dotenv';
import OpenAI from 'openai';
import z from 'zod';
import type { Request, Response } from 'express';
import { conversationRepository } from './repositories/conversation.repository';
dotenv.config();

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

const app = express();
app.use(express.json());
const port = process.env.PORT || 3000;

const chatSchema = z.object({
    prompt: z
        .string()
        .trim()
        .min(1, 'Prompt cannot be empty')
        .max(500, 'Prompt cannot exceed 500 characters'),
    conversationId: z.string().uuid('Invalid conversation ID format'),
});

app.post('/api/chat', async (req: Request, res: Response) => {
    const parseResult = chatSchema.safeParse(req.body);
    if (!parseResult.success) {
        return res.status(400).json({ error: parseResult.error.format() });
    }

    try {
        const { prompt, conversationId } = req.body;
        const lastResponseId =
            conversationRepository.getLastResponseId(conversationId);
        const response = await openai.responses.create({
            model: 'gpt-4o-minif',
            input: prompt,
            temperature: 0.2,
            max_output_tokens: 100,
            previous_response_id: lastResponseId,
        });
        res.json({ message: response.output_text });
        conversationRepository.setLastResponseId(conversationId, response.id);
    } catch (error) {
        res.status(500).json({
            error: 'An error occurred while processing your request.',
        });
    }
});

app.listen(port, () =>
    console.log(`Server is running on http://localhost:${port}`)
);
