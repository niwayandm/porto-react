const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 border-t border-[#fff1dc]/15 py-8">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <p className="font-display font-medium text-lg text-gray-400">
          © {currentYear} Ni Wayan Devina Maharani
        </p>
      </div>
    </footer>
  );
};

export default Footer;
