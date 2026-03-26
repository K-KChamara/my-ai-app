import z from 'zod';
import type { Request, Response } from 'express';
import { chatService } from '../services/chat.service';

// Implementation details
const chatSchema = z.object({
    prompt: z
        .string()
        .trim()
        .min(1, 'Prompt cannot be empty')
        .max(500, 'Prompt cannot exceed 500 characters'),
    conversationId: z.string().uuid('Invalid conversation ID format'),
});

// Public Interface
export const ChatController = {
    async sendMessage(req: Request, res: Response) {
        const parseResult = chatSchema.safeParse(req.body);
        if (!parseResult.success) {
            return res.status(400).json({ error: parseResult.error.format() });
        }

        try {
            const { prompt, conversationId } = req.body;
            const response = await chatService.sendMessage(
                prompt,
                conversationId
            );
            res.json(response.output);
        } catch (error) {
            res.status(500).json({
                error: 'An error occurred while processing your request.',
            });
        }
    },
};
