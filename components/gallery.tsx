"use client";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold" style={{color:"var(--color-heading)"}}>Gallery</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          
    <div key={0} className="p-4 rounded border shadow-xl bg-white -rotate-2 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295805/launchfolio/user-pic/ubxxws7hakbe2sjslisu.jpg" alt="I love birds" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">I love birds</p>
    </div>

    <div key={1} className="p-4 rounded border shadow-xl bg-white -rotate-1 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295814/launchfolio/user-pic/r5suqcgiywu9fr2m8c9f.jpg" alt="My Pookie" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">My Pookie</p>
    </div>

    <div key={2} className="p-4 rounded border shadow-xl bg-white rotate-3 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295821/launchfolio/user-pic/ub8o9ck4lzmlhxrxpq9a.jpg" alt="My Mini" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">My Mini</p>
    </div>

    <div key={3} className="p-4 rounded border shadow-xl bg-white -rotate-2 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295830/launchfolio/user-pic/lwozibsv6lnizcwqpdvo.jpg" alt="The Jhony" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">The Jhony</p>
    </div>

    <div key={4} className="p-4 rounded border shadow-xl bg-white rotate-3 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295842/launchfolio/user-pic/ihvb1pgxmjq4ifuv2yjs.jpg" alt="I love tree" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">I love tree</p>
    </div>

    <div key={5} className="p-4 rounded border shadow-xl bg-white -rotate-1 transition-transform hover:scale-105 hover:z-10 hover:rotate-0">
      <img src="https://res.cloudinary.com/des0whrgl/image/upload/v1781295847/launchfolio/user-pic/gsza8g7kdk2ou6u1na9b.jpg" alt="My tree" className="w-full aspect-[4/5] object-cover mb-4" />
      <p className="text-center font-mono text-gray-800 text-sm py-2">My tree</p>
    </div>
        </div>
      </div>
    </section>
  );
}