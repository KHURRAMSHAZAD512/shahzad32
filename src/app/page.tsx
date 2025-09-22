export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-cyan-400 to-green-400 text-transparent bg-clip-text drop-shadow-lg">
        Welcome to My Portfolio 🌟
      </h1>
      <p className="text-gray-300 mt-4 max-w-2xl">
        Hi, I'm Khurram Shahzad — A passionate web developer creating modern and stylish websites with Next.js & TailwindCSS.
      </p>

      {/* Profile Image */}
      <div className="mt-10">
        <img
          src="/khurram.jpg"
          alt="My Profile"
          className="w-30 h-30 rounded-full border-4 border-cyan-400 shadow-lg shadow-cyan-500/50"
        />
      </div>
    </section>
  );
}
