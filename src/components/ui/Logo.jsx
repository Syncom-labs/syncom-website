function Logo({ className = "" }) {
  return (
    <a href="#home" className={`inline-flex items-center ${className}`}>
      <img
        src="/images/syncom-Logo.webp"
        alt="SYNCOM Ltd"
        className="h-10 w-auto object-contain"
      />
    </a>
  );
}

export default Logo;