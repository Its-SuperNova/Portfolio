export const opacity = {
    initial: {
        opacity: 0
    },
    enter: {
        opacity: 1,
        transition: {duration: 1, delay: 0.2}
    },
}

export const slideUp = {
    initial: {
        top: 0,
        y: 0
    },
    exit: (travel = 0) => ({
        top: -travel,
        y: 0,
        transition: {duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2}
    })
}