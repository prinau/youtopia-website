import React from 'react';

const PauseIcon = () => {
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
        //     className="feather feather-pause-circle"
        //     viewBox="0 0 24 24"
        // >
        //     <circle cx="12" cy="12" r="10"></circle>
        //     <path d="M10 15L10 9"></path>
        //     <path d="M14 15L14 9"></path>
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
            <path d="M12 19L12 9" stroke="black" />
            <path d="M17.5 19V9" stroke="black" />
        </svg>
    );
};

export default PauseIcon;
