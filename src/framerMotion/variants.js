export const fadesIn = (direction, delay) => {
  return {
    hidden: {
      // Set initial position based on direction
      y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
      x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
      opacity: 0 // Start hidden
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: "tween", // Smooth non-physics-based animation
        duration: 1.2,
        delay: delay,
        ease: [0.25, 0.25, 0.25, 0.75] //Custom ease curve
      }
    }
  }
}