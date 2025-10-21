"use client"

export function AppleLogo() {
  const createDots = (radius: number, count: number) => {
    const dots = []
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * 2 * Math.PI - Math.PI / 2
      const x = 64 + radius * Math.cos(angle)
      const y = 64 + radius * Math.sin(angle)

      // Create color gradient: orange -> pink -> purple -> blue -> cyan
      const hue = (i / count) * 300 + 15 // Start at orange (15°) and go through 300° of hue
      const color = `hsl(${hue}, 80%, 60%)`

      dots.push(<circle key={i} cx={x} cy={y} r="2.5" fill={color} />)
    }
    return dots
  }

  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Circle 1 - Smallest */}
        <g className="animate-[fadeIn_0.6s_ease-in-out_0s_forwards] opacity-0">{createDots(35, 20)}</g>

        {/* Circle 2 */}
        <g className="animate-[fadeIn_0.6s_ease-in-out_0.3s_forwards] opacity-0">{createDots(45, 26)}</g>

        {/* Circle 3 */}
        <g className="animate-[fadeIn_0.6s_ease-in-out_0.6s_forwards] opacity-0">{createDots(55, 32)}</g>

        {/* Circle 4 - Largest */}
        <g className="animate-[fadeIn_0.6s_ease-in-out_0.9s_forwards] opacity-0">{createDots(63, 38)}</g>
      </svg>

      <div className="relative z-10 bg-background rounded-full p-4">
        <svg
          className="h-12 w-12 text-foreground"
          viewBox="0 0 24 24"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
      </div>
    </div>
  )
}
