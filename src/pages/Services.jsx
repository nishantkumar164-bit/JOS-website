
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Library,
  BookOpen,
  BookMarked,
  Globe2,
  CheckCircle2
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: Library,
    title: "Institutional Journal Supply",
    subtitle: "Connecting Libraries with Global Research",
    image:
      "https://images.unsplash.com/photo-1507738978512-35798112892c?auto=format&fit=crop&w=1000&q=85",
    description:
      "We supply a comprehensive catalog of printed and electronic journals to universities, colleges and research institutes nationwide.",
    points: [
      "Printed academic journal supply",
      "Electronic journal distribution",
      "Resources for universities and colleges",
      "Support for institutional library requirements"
    ]
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Specialized Academic Publishing",
    subtitle: "Knowledge Across Specialized Disciplines",
    image:
      "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=1000&q=85",
    description:
      "As dedicated publishers, we have produced over 2,000 e-books specializing in Agriculture and Veterinary Sciences.",
    points: [
      "Over 2,000 e-book publications",
      "Agriculture-focused academic resources",
      "Veterinary Sciences publications",
      "Indian and foreign language editions"
    ]
  },
  {
    number: "03",
    icon: BookMarked,
    title: "Print Book Distribution",
    subtitle: "Academic Books for Institutional Libraries",
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=85",
    description:
      "We serve as a full-service supplier of printed books across varied academic disciplines, tailoring our offerings to institutional requirements.",
    points: [
      "Academic textbook distribution",
      "Books across varied disciplines",
      "Institutional procurement support",
      "Resources for educational libraries"
    ]
  },
  {
    number: "04",
    icon: Globe2,
    title: "Digital Book Distribution",
    subtitle: "Supporting Modern Digital Libraries",
    image:
      "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1000&q=85",
    description:
      "We provide e-books and digital academic resources to support modern library requirements and evolving learning environments.",
    points: [
      "Electronic academic books",
      "Digital learning resources",
      "Multiple academic disciplines",
      "Resources for institutional libraries"
    ]
  }
];

function Services() {
  return (
    <>
      {/* HERO */}
      <section className="inner-hero services-hero">
        <div className="section-container">

          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Our Services</span>
          </div>

          <div className="section-label">WHAT WE OFFER</div>

          <h1>
            Academic Resources.
            <span> Comprehensive Solutions.</span>
          </h1>

          <p>
            From institutional journal supply to specialized
            academic publishing, we deliver print and digital
            knowledge solutions for educational communities.
          </p>
        </div>
      </section>

      {/* INTRO */}
      <section className="services-intro">
        <div className="section-container">
          <div className="center-heading">
            <div className="section-label">OUR CORE OFFERINGS</div>

            <h2>
              Resources That Support
              <span> Academic Excellence</span>
            </h2>

            <p>
              We combine publishing expertise and distribution
              capabilities to serve the diverse resource
              requirements of academic institutions.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE DETAILS */}
      <section className="service-details-section">
        <div className="section-container">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <div
                className={`service-detail ${
                  index % 2 !== 0 ? "reverse" : ""
                }`}
                key={service.number}
              >

                <div className="service-detail-image">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                  />

                  <div className="service-number">
                    {service.number}
                  </div>
                </div>

                <div className="service-detail-content">

                  <div className="detail-icon">
                    <Icon size={27} />
                  </div>

                  <div className="section-label">
                    OUR SERVICES
                  </div>

                  <h2>{service.title}</h2>

                  <h4>{service.subtitle}</h4>

                  <p>{service.description}</p>

                  <div className="service-check-list">
                    {service.points.map((point) => (
                      <div key={point}>
                        <CheckCircle2 size={17} />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>

                  <Link to="/contact" className="text-link">
                    Enquire About This Service
                    <ArrowRight size={18} />
                  </Link>

                </div>

              </div>
            );
          })}

        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="section-container">
          <div className="services-cta">

            <div>
              <div className="section-label light-label">
                HAVE AN INSTITUTIONAL REQUIREMENT?
              </div>

              <h2>
                Let's Find the Right
                <span> Academic Resources for You.</span>
              </h2>

              <p>
                Get in touch with our team to discuss your
                journal, book and digital publishing needs.
              </p>
            </div>

            <Link to="/contact" className="btn-light">
              Send an Enquiry <ArrowUpRight size={18} />
            </Link>

          </div>
        </div>
      </section>
    </>
  );
}

export default Services;
