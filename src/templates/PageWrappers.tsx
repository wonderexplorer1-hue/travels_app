
import Head from "next/head";
import { ReactNode } from "react";
import { api } from "~/server/fetchOpenai";

export default function PageWraper ({ children }: { children: ReactNode}) {
    // const hello = api.example.hello.useQuery({ text: "from tRPC" });

    return (
        <>
            <Head>
                <title>Travels</title>
                <meta name="description" content="Find your dream place" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <main 
                className={`
                    flex
                    h-screen 
                    items-center 
                    justify-center 
                    bg-gradient-to-b 
                    from-[#2e026d] to-[#15162c]
                    p-2
                `}
            >
                <div 
                    id='wrapper' 
                    className='
                        w-full 
                        h-full 
                        flex 
                        gap-6 
                        flex-col'
                    >
                    {children}
                </div>
            </main>
        </>
    );
};
