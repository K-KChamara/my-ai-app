import OpenAI from 'openai';
import { conversationRepository } from '../repositories/conversation.repository';

// Implementation details
const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

type ChatResponse = {
    id: string;
    output: string;
};
// Public Interface

export const chatService = {
    async sendMessage(
        prompt: string,
        conversationId: string
    ): Promise<ChatResponse> {
        const lastResponseId =
            conversationRepository.getLastResponseId(conversationId);
        const response = await openai.responses.create({
            model: 'gpt-4o-minif',
            input: prompt,
            temperature: 0.2,
            max_output_tokens: 100,
            previous_response_id: lastResponseId,
        });
        conversationRepository.setLastResponseId(conversationId, response.id);
        return {
            id: response.id,
            output: response.output_text,
        };
    },
};
