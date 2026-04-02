import { useForm } from 'react-hook-form';
import { Button } from '@/components/ui/button';
import { FaArrowUp } from 'react-icons/fa';

type FormData = {
    prompt: string;
};
const ChatBot = () => {
    const { register, handleSubmit, reset, formState } = useForm<FormData>();
    const onSubmit = (data: FormData) => {
        console.log(data);
        reset();
    };
    const onKeyDown = (e: React.KeyboardEvent<HTMLFormElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(onSubmit)();
        }
    };
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            onKeyDown={onKeyDown}
            className="flex flex- gap-2 items-end m-4 border-2 rounded-2xl p-4"
        >
            <textarea
                className="w-full focus:outline-none resize-none"
                {...register('prompt', {
                    required: true,
                    minLength: 1,
                    validate: (value) => value.trim() !== '',
                })}
                placeholder="Ask anything"
                maxLength={1000}
            />
            <Button
                disabled={!formState.isValid}
                className="rounded-full w-9 h-9"
            >
                <FaArrowUp />
            </Button>
        </form>
    );
};

export default ChatBot;
