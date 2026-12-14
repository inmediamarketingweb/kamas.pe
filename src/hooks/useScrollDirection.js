// // // import { useState, useEffect } from "react";

// // // function useScrollDirection(threshold = 10) {
// // //     const [scrollDirection, setScrollDirection] = useState("up");
// // //     const [lastScrollY, setLastScrollY] = useState(0);

// // //     useEffect(() => {
// // //         let ticking = false;

// // //         const updateScrollDirection = () => {
// // //             const scrollY = window.scrollY;

// // //             if (Math.abs(scrollY - lastScrollY) < threshold) {
// // //                 ticking = false;
// // //                 return;
// // //             }

// // //             setScrollDirection(scrollY > lastScrollY ? "down" : "up");
// // //             setLastScrollY(scrollY);
// // //             ticking = false;
// // //         };

// // //         const onScroll = () => {
// // //             if (!ticking) {
// // //                 window.requestAnimationFrame(updateScrollDirection);
// // //                 ticking = true;
// // //             }
// // //         };

// // //         window.addEventListener("scroll", onScroll);

// // //         return () => window.removeEventListener("scroll", onScroll);
// // //     }, [lastScrollY, threshold]);

// // //     return scrollDirection;
// // // }

// // // export default useScrollDirection;

// // import { useState, useEffect } from "react";

// // function useScrollDirection(threshold = 10) {
// //     const [scrollDirection, setScrollDirection] = useState("up");
// //     const [lastScrollY, setLastScrollY] = useState(0);
// //     const [hasScrolledDown, setHasScrolledDown] = useState(false);

// //     useEffect(() => {
// //         let ticking = false;

// //         const updateScrollDirection = () => {
// //             const scrollY = window.scrollY;

// //             if (Math.abs(scrollY - lastScrollY) < threshold) {
// //                 ticking = false;
// //                 return;
// //             }

// //             const direction = scrollY > lastScrollY ? "down" : "up";
// //             setScrollDirection(direction);

// //             if (direction === "down" && scrollY > 0) {
// //                 setHasScrolledDown(true);
// //             }

// //             setLastScrollY(scrollY);
// //             ticking = false;
// //         };

// //         const onScroll = () => {
// //             if (!ticking) {
// //                 window.requestAnimationFrame(updateScrollDirection);
// //                 ticking = true;
// //             }
// //         };

// //         window.addEventListener("scroll", onScroll, { passive: true });

// //         return () => window.removeEventListener("scroll", onScroll);
// //     }, [lastScrollY, threshold]);

// //     return { scrollDirection, hasScrolledDown };
// // }

// // export default useScrollDirection;

// import { useState, useEffect } from "react";

// function useScrollDirection(threshold = 10) {
//     const [scrollDirection, setScrollDirection] = useState("up");
//     const [lastScrollY, setLastScrollY] = useState(0);

//     useEffect(() => {
//         let ticking = false;

//         const updateScrollDirection = () => {
//             const scrollY = window.scrollY;

//             if (Math.abs(scrollY - lastScrollY) < threshold) {
//                 ticking = false;
//                 return;
//             }

//             setScrollDirection(scrollY > lastScrollY ? "down" : "up");
//             setLastScrollY(scrollY);
//             ticking = false;
//         };

//         const onScroll = () => {
//             if (!ticking) {
//                 window.requestAnimationFrame(updateScrollDirection);
//                 ticking = true;
//             }
//         };

//         window.addEventListener("scroll", onScroll, { passive: true });

//         return () => window.removeEventListener("scroll", onScroll);
//     }, [lastScrollY, threshold]);

//     return { scrollDirection };
// }

// export default useScrollDirection;

import { useState, useEffect } from "react";

function useScrollDirection(threshold = 10) {
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        let ticking = false;

        const updateScrollY = () => {
            setScrollY(window.scrollY);
            ticking = false;
        };

        const onScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(updateScrollY);
                ticking = true;
            }
        };

        window.addEventListener("scroll", onScroll, { passive: true });

        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return { scrollY };
}

export default useScrollDirection;
