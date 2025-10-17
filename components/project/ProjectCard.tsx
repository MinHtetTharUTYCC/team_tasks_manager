'use client';

import { getFormattedDate } from '@/lib/date/formatDate';
import { ProjectListItem } from '@/types/api-types';
import { SquareCheckBig, Users } from 'lucide-react';
import Link from 'next/link';

import React from 'react';

export default function ProjectCard({ project }: { project: ProjectListItem }) {
    return (
        <Link
            href={`/projects/${project.id}`}
            className={`border-l-4 border-blue-500 bg-gray-800 text-foreground rounded-lg px-4 py-2 shadow-sm
         hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-pointer`}
        >
            <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-md truncate">{project.name}</h3>
                    {project.description && (
                        <p className="text-gray-200 text-sm mt-1 line-clamp-2">
                            {project.description}
                        </p>
                    )}
                </div>
            </div>

            <div className="flex items-center justify-between flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{project._count.members}</span>
                    </div>
                    <div className="flex items-center gap-1">
                        <SquareCheckBig className="h-4 w-4" />
                        <span>{project._count.tasks}</span>
                    </div>
                </div>
                <span className="font-semibold text-xs text-gray-400">
                    {/* Created at {formatDate(project.createdAt)} */}
                    {getFormattedDate(new Date(project.createdAt))}
                </span>
            </div>
        </Link>
    );
}
