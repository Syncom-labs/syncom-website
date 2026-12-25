
import { ArrowUpRight } from "lucide-react";
import Container from "../ui/Container";
import Logo from "../ui/Logo";
import { company } from "../../data/company";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-black/[0.05] bg-white py-12">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          <div className="lg:col-span-2">
            <Logo />

            <p className="mt-6 max-w-sm leading-7 text-[#6E6E73]">
              Building innovative software products that help
              businesses drive sales, improve operations and
              achieve sustainable growth.
            </p>

            <p className="mt-5 text-sm font-medium text-[#1473E6]">
              Technology. Innovation. Growth.
            </p>
          </div>

          <div>
            <h4 className="font-semibold">Explore</h4>

            <div className="mt-6 flex flex-col gap-4 text-sm text-[#6E6E73]">
              <a href="#home" className="hover:text-[#1473E6]">Home</a>
              <a href="#about" className="hover:text-[#1473E6]">About us</a>
              <a href="#products" className="hover:text-[#1473E6]">Our products</a>
              <a href="#values" className="hover:text-[#1473E6]">Our values</a>
              <a href="#contact" className="hover:text-[#1473E6]">Contact</a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold">Connect</h4>

            <div className="mt-6 flex flex-col gap-4 text-sm text-[#6E6E73]">
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 hover:text-[#1473E6]"
              >
                Email us <ArrowUpRight size={14} />
              </a>

              {company.socialLinks.linkedin && (
                <a
                  href={company.socialLinks.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-[#1473E6]"
                >
                  LinkedIn <Linkedin size={14} />
                </a>
              )}

              {company.socialLinks.instagram && (
                <a
                  href={company.socialLinks.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-[#1473E6]"
                >
                  Instagram <Instagram size={14} />
                </a>
              )}

              <span>Rwanda</span>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 border-t border-gray-100 pt-7 text-xs text-[#86868B] md:flex-row">
          <p>
            © {currentYear} SYNCOM Ltd. All rights reserved.
          </p>

          <p>
            Built with purpose. Designed for impact.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
