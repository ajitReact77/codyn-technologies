"use client";
import React from "react";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { projects } from "@/lib/projects-data";
import Image from "next/image";

export default function HeroScrollDemo() {
    return (
        <div className="flex flex-col overflow-hidden bg-gradient-to-b from-slate-900 to-black pb-2">
            <ContainerScroll
                titleComponent={
                    <div className="flex items-center flex-col">
                        <h1 className="text-4xl font-semibold text-black dark:text-white">
                            Where Ideas <br />
                            <span className="text-2xl sm:text-4xl md:text-6xl font-bold mt-1 leading-none text-cyan-400">
                               Become Digital Experiences
                            </span>
                        </h1>
                    </div>
                }
            >
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6 p-6 h-full overflow-y-auto no-scrollbar bg-zinc-950">
                    {projects.slice(0, 9).map((project, idx) => (
                        <div
                            key={project.title + idx}
                            className="group relative bg-zinc-900 rounded-2xl p-3 border border-zinc-800 hover:border-cyan-500/50 transition-all duration-300 shadow-xl overflow-hidden aspect-video"
                        >
                            <div className="relative h-full w-full overflow-hidden rounded-xl">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                                    <h3 className="text-[10px] md:text-sm font-bold text-white truncate">
                                        {project.title}
                                    </h3>
                                    <p className="text-[8px] md:text-xs text-cyan-400">
                                        {project.category}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ContainerScroll>
        </div>
    );
}

// Add custom scrollbar hiding for the container
const style = `
.no-scrollbar::-webkit-scrollbar {
    display: none;
}
.no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
}
`;

if (typeof document !== 'undefined') {
    const styleSheet = document.createElement("style");
    styleSheet.innerText = style;
    document.head.appendChild(styleSheet);
}
