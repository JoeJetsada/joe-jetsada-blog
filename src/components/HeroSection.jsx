export default function HeroSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-12 pt-5 mt-15 mb-15 md:px-12 md:py-20 lg:px-[72px] backdrop-blur-md bg-white/50 rounded-xl">
      <div className="flex flex-col items-center gap-6 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center md:gap-10 lg:gap-16 ">

        <div className="text-center md:text-right ">
          <h1 className="text-[32px] font-semibold leading-tight text-red-400 sm:text-4xl md:text-[40px] lg:text-5xl">
            Weird trees,
            <br className="md:hidden" /><p className="text-accent-100">wild stories.</p>
          </h1>
          <p className="mx-auto mt-4 max-w-xs text-sm leading-relaxed text-red-300 md:ml-auto md:mr-0 md:mt-6 md:max-w-[220px] md:text-xs lg:max-w-[260px] lg:text-sm">
            Some trees don't just grow they look like they came from another planet.
          </p>
        </div>

        <div className="w-full md:order-none md:w-[236px] lg:w-[300px]">
          <img
            src="https://scontent.fbkk22-3.fna.fbcdn.net/v/t39.30808-6/593698700_10238633987967001_7585444579475807869_n.jpg?stp=dst-jpg_tt6&cstp=mx1536x1536&ctp=s1536x1536&_nc_cat=101&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=6ee11a&_nc_eui2=AeFag9nYcp6yrwE5QbSO3h3D-pSRiaBBpsr6lJGJoEGmyqejCGKQHSH63Jm8SYEBeyY&_nc_ohc=agJanFZVE3sQ7kNvwEiefnU&_nc_oc=AdrfrnHrkrFyEml51B2Cc3Y_osFO86-Wbm6w0nkaOmu9z08lRLK09hzYSLcdhA8YVjE&_nc_zt=23&_nc_ht=scontent.fbkk22-3.fna&_nc_gid=VoGXi--7pjjtyKfxh6mbCg&_nc_ss=7b3a8&oh=00_AQUtgii6tTfsfWH4hxwoiiTu8uKXTzvKNUt-o1jCHwWH1w&oe=6B29A774"
            alt="Joe jetsada"
            className="aspect-[3/4] w-full rounded-2xl object-cover md:aspect-[236/323]"
          />
        </div>

        <div className="w-full text-left md:w-auto">
          <p className="text-xs text-red-300 md:text-[10px]">-Author</p>
          <h2 className="mt-1 text-xl font-semibold text-red-400 md:text-lg md:font-medium">
            Jetsada .N
          </h2>
          <p className="mt-3 text-base leading-relaxed text-red-300 md:max-w-[260px] md:text-xs lg:max-w-[300px] lg:text-sm">
            I'm Joe,  a dedicated collector with a deep interest in rare and extraordinary plant species.
            In my spare time, I propagate new plants, repot them as they grow, and give each one the attention and care it needs to thrive.
          </p>
          <p className="mt-6 text-base leading-relaxed text-red-300 md:mt-5 md:max-w-[260px] md:text-xs lg:max-w-[300px] lg:text-sm">
            I hope to share their unique stories and characteristics, and perhaps inspire others to discover the joy of growing one of their own.
          </p>
        </div>
      </div>
    </section>
  );
}
