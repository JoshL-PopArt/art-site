export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 grid gap-[clamp(28px,6vw,90px)] border-t border-line px-[clamp(20px,5vw,64px)] py-[90px] max-md:py-[60px] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]"
    >
      <h2 className="text-[clamp(30px,4vw,48px)] font-light leading-[1.1] tracking-[-0.01em]">
        About the artist
      </h2>
      <div className="max-w-[60ch] text-[18px] leading-[1.6]">
        <p className="mb-4">
          I am a self-taught painter working in oil on canvas. My abstract style is built on shape and color combinations that give the viewer a sense of depth and perspective in a colorful environment. My goal is to create art that gives people a sense of joy and whimsy.
        </p>
        <img
          src="images/artist.jpg"
          alt="Portrait of the artist"
          className="mt-6 aspect-[4/5] w-[min(100%,280px)] object-cover"
        />
      </div>
    </section>
  );
}
