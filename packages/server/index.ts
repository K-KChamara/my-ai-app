import express from 'express';
import dotenv from 'dotenv';
import z from 'zod';
import type { Request, Response } from 'express';
import { chatService } from './services/chat.service';
dotenv.config();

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
        const response = await chatService.sendMessage(prompt, conversationId);
        res.json(response.output);
    } catch (error) {
        res.status(500).json({
            error: 'An error occurred while processing your request.',
        });
    }
});

app.listen(port, () =>
    console.log(`Server is running on http://localhost:${port}`)
);
