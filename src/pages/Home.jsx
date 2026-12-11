
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Library,
  Globe2,
  GraduationCap,
  BookMarked,
  Languages,
  Building2,
  Microscope,
  CheckCircle2
} from "lucide-react";

const services = [
  {
    icon: Library,
    number: "01",
    title: "Institutional Journal Supply",
    description:
      "Reliable supply of printed and electronic journals to universities, colleges and research institutions across India."
  },
  {
    icon: BookOpen,
    number: "02",
    title: "Specialized E-Book Publishing",
    description:
      "Over 2,000 academic e-books specializing in Agriculture and Veterinary Sciences."
  },
  {
    icon: BookMarked,
    number: "03",
    title: "Printed Book Distribution",
    description:
      "Comprehensive academic book supply across multiple disciplines to meet institutional requirements."
  },
  {
    icon: Globe2,
    number: "04",
    title: "Digital Book Distribution",
    description:
      "Accessible digital academic resources supporting modern libraries, educators and researchers."
  }
];

function Home() {
  return (
    <>
      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-container">

          <div className="hero-content">
            <div className="eyebrow">
              <span className="eyebrow-dot"></span>
              YOUR ACADEMIC KNOWLEDGE PARTNER
            </div>

            <h1>
              Connecting Knowledge.
              <span> Empowering Research.</span>
            </h1>

            <p>
              Bridging the gap between global scholarship and
              academic institutions through trusted publishing,
              journal supply and digital knowledge solutions.
            </p>

            <div className="hero-actions">
              <Link to="/services" className="btn-primary">
                Explore Our Services <ArrowRight size={18} />
              </Link>

              <Link to="/contact" className="btn-secondary">
                Get in Touch <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="hero-trust">
              <div className="trust-icon">
                <CheckCircle2 size={18} />
              </div>
              <span>14 Years of Academic Publishing Experience</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image">
              <img
                src="/images/hero.jpg?auto=format&fit=crop&w=1000&q=85"
                alt="Academic library and scholarly resources"
              />
            </div>

            <div className="hero-floating-card">
              <div className="floating-icon">
                <BookOpen size={24} />
              </div>
              <div>
                <strong>2,000+</strong>
                <span>Published E-Books</span>
              </div>
            </div>

            <div className="hero-circle hero-circle-one"></div>
            <div className="hero-circle hero-circle-two"></div>
          </div>

        </div>

        <div className="hero-bottom-line"></div>
      </section>

      {/* STATISTICS */}
      <section className="stats-section">
        <div className="stats-container">

          <div className="stat-item">
            <strong>14<span>+</span></strong>
            <p>Years of Experience</p>
          </div>

          <div className="stat-item">
            <strong>2,000<span>+</span></strong>
            <p>E-Book Publications</p>
          </div>

          <div className="stat-item">
            <strong>Multi</strong>
            <p>Language Publications</p>
          </div>

          <div className="stat-item">
            <strong>Pan India</strong>
            <p>Institutional Reach</p>
          </div>

        </div>
      </section>

      {/* ABOUT INTRODUCTION */}
      <section className="section-padding about-preview">
        <div className="section-container about-grid">

          <div className="about-image-wrap">
            <img
              src="/images/acount_book.avif?auto=format&fit=crop&w=1000&q=85"
              alt="Academic books and library resources"
            />

            <div className="experience-card">
              <strong>14+</strong>
              <span>Years of<br />Trust & Expertise</span>
            </div>
          </div>

          <div className="about-content">
            <div className="section-label">ABOUT OUR COMPANY</div>

            <h2>
              Making Academic
              <span> Knowledge Accessible</span>
            </h2>

            <p>
              Established 14 years ago, Journals and Online Services
              has grown into a trusted academic publishing and
              distribution partner for educational and research
              institutions across India.
            </p>

            <p>
              We connect institutions with valuable scholarly
              resources through dependable print and digital
              publishing solutions, supporting students,
              educators and researchers.
            </p>

            <div className="about-points">
              <div><CheckCircle2 /> Academic publishing expertise</div>
              <div><CheckCircle2 /> Print and digital solutions</div>
              <div><CheckCircle2 /> Specialized multilingual resources</div>
            </div>

            <Link to="/about" className="text-link">
              Discover Our Story <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="section-padding services-section">
        <div className="section-container">

          <div className="section-heading">
            <div>
              <div className="section-label">WHAT WE DO</div>
              <h2>
                Comprehensive Academic
                <span> Resource Solutions</span>
              </h2>
            </div>

            <Link to="/services" className="text-link">
              View All Services <ArrowRight size={18} />
            </Link>
          </div>

          <div className="services-grid">
            {services.map((service) => {
              const Icon = service.icon;

              return (
                <div className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <div className="service-icon">
                      <Icon size={27} />
                    </div>
                    <span>{service.number}</span>
                  </div>

                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <Link to="/services" aria-label={`Learn about ${service.title}`}>
                    <ArrowUpRight size={21} />
                  </Link>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* SPECIALIZATION */}
      <section className="specialization-section">
        <div className="section-container specialization-grid">

          <div>
            <div className="section-label light-label">
              OUR PUBLISHING EXPERTISE
            </div>

            <h2>
              Specialized Knowledge.
              <span> Broader Academic Reach.</span>
            </h2>

            <p>
              Our specialized publishing portfolio focuses on
              Agriculture and Veterinary Sciences, bringing
              valuable academic content to diverse learning
              communities.
            </p>

            <Link to="/services" className="btn-light">
              Explore Our Publications <ArrowRight size={18} />
            </Link>
          </div>

          <div className="specialization-cards">
            <div className="specialization-card">
              <div><Microscope size={30} /></div>
              <h3>Agriculture</h3>
              <p>Specialized academic publications and resources.</p>
            </div>

            <div className="specialization-card">
              <div><GraduationCap size={30} /></div>
              <h3>Veterinary Sciences</h3>
              <p>Knowledge resources for education and research.</p>
            </div>

            <div className="specialization-card">
              <div><Languages size={30} /></div>
              <h3>Multilingual Publishing</h3>
              <p>Publications across Indian and foreign languages.</p>
            </div>

            <div className="specialization-card">
              <div><Building2 size={30} /></div>
              <h3>Institutional Support</h3>
              <p>Academic resources for modern institutions.</p>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="section-container">
          <div className="home-cta">
            <div>
              <div className="section-label light-label">
                LET'S WORK TOGETHER
              </div>

              <h2>
                Looking for Reliable Academic
                <span> Publishing Solutions?</span>
              </h2>

              <p>
                Let's help your institution access the scholarly
                resources it needs.
              </p>
            </div>

            <Link to="/contact" className="btn-light">
              Contact Our Team <ArrowUpRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
