
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Globe2,
  GraduationCap,
  Target,
  Eye,
  CheckCircle2,
  Languages,
  Library
} from "lucide-react";

function About() {
  return (
    <>
      {/* PAGE HERO */}
      <section className="inner-hero">
        <div className="section-container">
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>

          <div className="section-label">WHO WE ARE</div>

          <h1>
            Bridging Knowledge.
            <span> Empowering Academia.</span>
          </h1>

          <p>
            Discover our journey, expertise and commitment to
            making scholarly resources accessible to academic
            institutions across India.
          </p>
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="section-padding">
        <div className="section-container about-page-grid">

          <div className="about-page-image">
            <img
              src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1000&q=85"
              alt="Academic library"
            />

            <div className="about-image-caption">
              <BookOpen size={23} />
              <div>
                <strong>14 Years</strong>
                <span>Of Academic Publishing Experience</span>
              </div>
            </div>
          </div>

          <div className="about-page-content">
            <div className="section-label">
              OUR STORY
            </div>

            <h2>
              A Trusted Partner in
              <span> Academic Publishing</span>
            </h2>

            <p>
              Established 14 years ago, Journals and Online
              Services has grown into a trusted academic
              publishing and distribution partner for
              educational and research institutions across India.
            </p>

            <p>
              Built on a commitment to making scholarly
              resources accessible, we bridge the gap between
              global research and institutional libraries
              through reliable print and digital solutions.
            </p>

            <p>
              Our experience spans institutional journal
              supply, specialized academic publishing and
              comprehensive book distribution services.
            </p>

            <Link to="/services" className="btn-primary about-btn">
              Explore Our Services <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* COMPANY STATS */}
      <section className="about-stats">
        <div className="section-container about-stats-grid">
          <div>
            <strong>14+</strong>
            <span>Years of Industry Experience</span>
          </div>

          <div>
            <strong>2,000+</strong>
            <span>Published E-Books</span>
          </div>

          <div>
            <strong>Multiple</strong>
            <span>Indian & Foreign Languages</span>
          </div>

          <div>
            <strong>Pan India</strong>
            <span>Institutional Services</span>
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="section-padding">
        <div className="section-container">

          <div className="center-heading">
            <div className="section-label">OUR PURPOSE</div>
            <h2>
              Driven by Knowledge.
              <span> Focused on Accessibility.</span>
            </h2>
            <p>
              Our work is guided by a commitment to supporting
              academic communities with accessible scholarly
              resources and dependable publishing solutions.
            </p>
          </div>

          <div className="purpose-grid">

            <div className="purpose-card">
              <div className="purpose-icon">
                <Target size={29} />
              </div>

              <h3>Our Mission</h3>

              <p>
                To make scholarly resources accessible to
                educational and research institutions through
                dependable journal supply, academic publishing
                and print and digital distribution solutions.
              </p>
            </div>

            <div className="purpose-card">
              <div className="purpose-icon">
                <Eye size={29} />
              </div>

              <h3>Our Vision</h3>

              <p>
                To contribute to a more connected academic
                ecosystem by helping institutions, educators
                and researchers access relevant knowledge
                through evolving publishing formats.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section className="about-expertise">
        <div className="section-container">

          <div className="expertise-heading">
            <div>
              <div className="section-label light-label">
                OUR EXPERTISE
              </div>

              <h2>
                Supporting Every Stage
                <span> of Academic Knowledge</span>
              </h2>
            </div>

            <p>
              From academic journals to specialized e-books,
              we bring together resources that serve the
              evolving needs of institutional libraries.
            </p>
          </div>

          <div className="expertise-grid">

            <div className="expertise-item">
              <Library size={30} />
              <h3>Institutional Resources</h3>
              <p>
                Journal procurement and distribution for
                universities, colleges and research institutes.
              </p>
            </div>

            <div className="expertise-item">
              <BookOpen size={30} />
              <h3>Academic Publishing</h3>
              <p>
                Specialized e-book publishing in Agriculture
                and Veterinary Sciences.
              </p>
            </div>

            <div className="expertise-item">
              <Languages size={30} />
              <h3>Multilingual Content</h3>
              <p>
                Publications available across multiple Indian
                and foreign languages.
              </p>
            </div>

            <div className="expertise-item">
              <Globe2 size={30} />
              <h3>Print & Digital</h3>
              <p>
                Academic books and journals in both print
                and electronic formats.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section className="section-padding">
        <div className="section-container">
          <div className="about-cta">
            <div>
              <h2>
                Let's Make Knowledge
                <span> More Accessible.</span>
              </h2>
              <p>
                Connect with us to explore academic publishing
                and institutional resource solutions.
              </p>
            </div>

            <Link to="/contact" className="btn-primary">
              Connect With Us <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
