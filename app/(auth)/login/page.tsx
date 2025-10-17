'use client';
import { useUser } from '@/app/context/UserContext';
import { Button } from '@/components/ui/button';
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const formSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'At least 6 characters').max(20, 'at most 20 characters'),
});

function page() {
    const router = useRouter();

    const { setUser } = useUser();
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: '',
            password: '',
        },
    });

    const onSubmit = async (values: z.infer<typeof formSchema>) => {
        try {
            setIsLoading(true);
            const res = await fetch(`api/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(values),
            });
            if (res.ok) {
                const { access_token, user } = await res.json();
                console.log('TOKEN: ', access_token);
                console.log('USER DATA: ', user);

                setUser(user);
                router.push('/');
            }
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative h-screen flex items-center justify-center">
            <div className="absolute inset-0 z-10">
                <div className="relative overflow-hidden w-full h-full">
                    <Image
                        src={'/images/org-bg.png'}
                        alt={'Background'}
                        priority
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
            <div className="max-w-xl w-full m-4 md:m-0 bg-black/20 p-6 rounded-2xl z-50 backdrop-blur">
                <div className="space-y-4">
                    <h4 className="text-2xl font-bold text-center">Tasks Manager</h4>
                    <h4 className="text-xl font-semibold ml-4">Sign in to your account</h4>
                </div>
                <Form {...form}>
                    <form className="p-4 space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
                        <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel htmlFor="email" className="uppercase">
                                        Email
                                    </FormLabel>
                                    <FormControl>
                                        <div className="relative group">
                                            <input
                                                id="email"
                                                type="email"
                                                autoComplete="email"
                                                placeholder="Email address"
                                                // required
                                                {...field}
                                                className="w-full pr-10 pl-4 py-2 bg-transparent  focus:outline-none
                                            border-2 border-gray-400 rounded-lg  focus:border-violet-500
                                            hover:border-violet-400 transition-all duration-300"
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel htmlFor="password" className="uppercase">
                                        Password
                                    </FormLabel>
                                    <FormControl>
                                        <div className="relative group">
                                            <input
                                                id="password"
                                                type="password"
                                                autoComplete="current-password"
                                                placeholder="Password"
                                                // required
                                                {...field}
                                                className="w-full pr-10 pl-4 py-2 bg-transparent focus:outline-none
                                            border-2 border-gray-400 rounded-lg  focus:border-violet-500
                                            hover:border-violet-400 transition-all duration-300"
                                            />
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full mt-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white border-2 border-gray-300 hover:from-blue-600 hover:to-purple-600 ${
                                isLoading ? 'cursor-not-allowed' : 'cursor-pointer'
                            }`}
                        >
                            {isLoading ? 'Signing in...' : 'SIGN IN'}
                        </Button>
                    </form>
                </Form>
            </div>
        </div>
    );
}

export default page;
