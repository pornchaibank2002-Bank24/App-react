function HeroSection() {
    return (
      <section className="mx-auto grid max-w-[1000px] grid-cols-1 items-center gap-10 bg-[#faf9f7] px-8 py-12 md:grid-cols-3">
        <div className="text-center md:text-right">
        <h1 className="text-center text-4xl! font-bold leading-tight text-[#24211f]! md:text-right">
            Stay
            <br />
            Informed,
            <br />
            Stay Inspired
          </h1>
  
          <p className="mt-3 text-sm text-gray-500">
            Discover a World of Knowledge at Your Fingertips.
            <br />
            Your Daily Dose of Inspiration and Information.
          </p>
        </div>
  
        <img
          src="https://res.cloudinary.com/dcbpjtd1r/image/upload/v1728449784/my-blog-post/xgfy0xnvyemkklcqodkg.jpg"
          alt="Author holding a cat"
          className="mx-auto h-[423px] w-full max-w-[308px] rounded-xl object-cover"
        />
  
        <div className="text-left text-sm leading-5 text-[#24211f]">
          <p className="text-xs">-Author</p>
  
          <h2 className="mb-2 text-base! font-semibold text-[#292722]!">
            Thompson P.
          </h2>
  
          <p>
            I am a pet enthusiast and freelance writer who specializes in animal
            behavior and care. With a deep love for cats, I enjoy sharing insights
            on feline companionship and wellness.
          </p>
  
          <p className="mt-3">
            When I’m not writing, I spend time volunteering at my local animal
            shelter, helping cats find loving homes.
          </p>
        </div>
      </section>
    )
  }
  
  export default HeroSection