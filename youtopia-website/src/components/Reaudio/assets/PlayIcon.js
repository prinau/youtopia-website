import React from 'react';

const PlayIcon = () => {
    return (
        // <svg
        //     xmlns="http://www.w3.org/2000/svg"
        //     width="24"
        //     height="24"
        //     fill="none"
        //     stroke="currentColor"
        //     strokeLinecap="round"
        //     strokeLinejoin="round"
        //     strokeWidth="2"
        //     className="play-icon play-circle"
        //     viewBox="0 0 24 24"
        // >
        //     <circle cx="12" cy="12" r="10"></circle>
        //     <path d="M10 8L16 12 10 16 10 8z"></path>
        // </svg>
        <svg
            width="29"
            height="29"
            viewBox="0 0 29 29"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M14.5 28C21.9558 28 28 21.9558 28 14.5C28 7.04416 21.9558 1 14.5 1C7.04416 1 1 7.04416 1 14.5C1 21.9558 7.04416 28 14.5 28Z"
                stroke="black"
                strokeMiterlimit="10"
            />
            <path d="M13 19L13 9" stroke="black" />
            <path
                d="M13 9L17.9 13.906L13 18.814"
                stroke="black"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export default PlayIcon;
