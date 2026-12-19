// Card artwork: a real image when the project has one, otherwise a generated gradient.
const LOOKS = {
  dawn: 'linear-gradient(170deg, #f2b27a 0%, #c4635a 45%, #2c1a2e 100%)',
  rail: 'linear-gradient(170deg, #17324a 0%, #0d1a2a 55%, #e0a44a 130%)',
  neon: 'linear-gradient(120deg, #e5283a 0%, #5b1a6e 55%, #101030 100%)',
  sea: 'linear-gradient(175deg, #bfe3ea 0%, #2f89a6 50%, #0b2a3a 100%)',
  ember: 'linear-gradient(160deg, #3a1208 0%, #a8391b 60%, #f2a33c 120%)',
  violet: 'linear-gradient(140deg, #2a1a5e 0%, #6a3bd1 60%, #e58ac0 120%)',
};

export default function Scene({ name, image, logo = false, overlay = false, className = '' }) {
  if (image && logo) {
    // A logo sits whole on white. With overlay text on top, it moves up and a dark fade backs the text.
    return (
      <div className={`relative overflow-hidden bg-white ${className}`} aria-hidden="true">
        <img
          src={image}
          alt=""
          loading="lazy"
          className={`absolute inset-x-0 top-0 w-full object-contain ${overlay ? 'h-[62%] pt-[6%]' : 'h-full p-4'}`}
        />
        {overlay && <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black via-black/80 to-transparent" />}
      </div>
    );
  }
  if (image) {
    return (
      <div className={`relative overflow-hidden bg-black ${className}`} aria-hidden="true">
        <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        {/* Keeps the title readable over bright photos. */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: LOOKS[name] }} aria-hidden="true">
      <div className="absolute -left-1/4 top-1/3 h-2/3 w-[150%] -rotate-6 rounded-[50%] bg-black/35 blur-xl" />
      <div className="absolute right-[12%] top-[14%] h-1/4 w-[18%] rounded-full bg-white/50 blur-2xl" />
      <div className="absolute inset-x-0 top-0 h-[7%] bg-black" />
      <div className="absolute inset-x-0 bottom-0 h-[7%] bg-black" />
    </div>
  );
}
