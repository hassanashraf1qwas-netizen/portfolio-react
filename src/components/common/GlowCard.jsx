const GlowCard = ({ children }) => {
  return (
    <div className="relative p-[1px] rounded-3xl overflow-hidden group">

      {/* Glow Border */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition duration-500"></div>

      {/* Content */}
      <div className="relative rounded-3xl bg-[#111827] border border-white/10 backdrop-blur-xl p-8 h-full">
        {children}
      </div>

    </div>
  );
};

export default GlowCard;