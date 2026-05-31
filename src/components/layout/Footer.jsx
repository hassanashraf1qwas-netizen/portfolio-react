import Container from "./Container";

const Footer = () => {
  return (
    <footer className="py-10 border-t border-white/10">

      <Container>

        <div className="flex flex-col md:flex-row items-center justify-between gap-5">

          <h2 className="text-2xl font-bold">
            Hassan.
          </h2>

          <p className="text-gray-400 text-center">
            © 2026 Hassan Ashraf. All rights reserved.
          </p>

        </div>

      </Container>

    </footer>
  );
};

export default Footer;