import React from 'react';

interface KovaneLogoProps extends React.SVGProps<SVGSVGElement> {
    className?: string;
}

export function KovaneLogo({ className, ...props }: KovaneLogoProps) {
    return (
        <svg
            viewBox="0 0 24 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={className}
            {...props}
        >
            {/* Filled upward-pointing triangle */}
            <path
                d="M12 2L3 16H21L12 2Z"
                fill="#3fd6e0"
            />
            {/* Outlined downward-pointing triangle beneath it */}
            {/* Starts from the bottom of the upward triangle */}
            <path
                d="M3 20H21L12 34L3 20Z"
                stroke="#3fd6e0"
                strokeWidth="1.5"
                strokeLinejoin="round"
            />
            {/* Small circle joining them at the center/gap */}
            <circle
                cx="12"
                cy="18"
                r="1.5"
                fill="#050709"
                stroke="#3fd6e0"
                strokeWidth="1"
            />
        </svg>
    );
}
