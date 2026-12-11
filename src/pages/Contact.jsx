
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Send,
  CheckCircle2,
  Clock,
  Globe2
} from "lucide-react";

const API_URL =
  "https://q5xdofv9c9.execute-api.ap-south-1.amazonaws.com";

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setError("");

    const form = e.currentTarget;

    const payload = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      phone: form.elements.phone.value.trim(),
      subject: form.elements.subject.value,
      message: form.elements.message.value.trim()
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const responseText = await response.text();
        throw new Error(
          responseText || `Request failed (${response.status})`
        );
      }

      setSubmitted(true);
      form.reset();

    } catch (err) {
      console.error("Contact form submission error:", err);

      setError(
        "We couldn't submit your enquiry. Please try again or contact us directly."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* HERO */}
      <section className="inner-hero contact-hero">
        <div className="section-container">

          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Contact Us</span>
          </div>

          <div className="section-label">GET IN TOUCH</div>

          <h1>
            Let's Start a
            <span> Conversation.</span>
          </h1>

          <p>
            Have an institutional requirement or looking for
            academic publishing resources? We'd be happy to
            hear from you.
          </p>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section-padding contact-section">
        <div className="section-container contact-grid">

          {/* CONTACT INFORMATION */}
          <div className="contact-info">

            <div className="section-label">
              CONTACT INFORMATION
            </div>

            <h2>
              We'd Love to
              <span> Hear From You</span>
            </h2>

            <p className="contact-intro">
              Connect with Journals and Online Services for
              enquiries about academic journals, publishing
              and institutional book distribution.
            </p>

            <div className="contact-info-list">

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Mail size={21} />
                </div>

                <div>
                  <span>Email Us</span>
                  <a href="mailto:Journalsandos@gmail.com">
                    Journalsandos@gmail.com
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Phone size={21} />
                </div>

                <div>
                  <span>Call Us</span>
                  <a href="tel:+919999808313">
                    +91 9999 808 313
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <MapPin size={21} />
                </div>

                <div>
                  <span>Our Location</span>
                  <p>K-6 Model town 3rd, New Delhi - 110009</p>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-info-icon">
                  <Globe2 size={21} />
                </div>

                <div>
                  <span>Our Reach</span>
                  <p>Serving Institutions Across India</p>
                </div>
              </div>

            </div>

            <div className="contact-note">
              <Clock size={19} />
              <div>
                <strong>We're Here to Help</strong>
                <p>
                  Reach out to us for your academic resource
                  and institutional requirements.
                </p>
              </div>
            </div>

          </div>

          {/* CONTACT FORM */}
          <div className="contact-form-card">

            <div className="form-heading">
              <h3>Send Us an Enquiry</h3>
              <p>
                Fill out the form below and share your
                requirements with us.
              </p>
            </div>

            {submitted ? (

              <div className="form-success">
                <CheckCircle2 size={48} />

                <h3>Thank You!</h3>

                <p>
                  Your enquiry has been submitted successfully.
                  Our team will get back to you shortly.
                </p>

                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    setSubmitted(false);
                    setError("");
                  }}
                >
                  Submit Another Enquiry
                </button>
              </div>

            ) : (

              <form onSubmit={handleSubmit}>

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="Enter your name"
                      maxLength={100}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="Enter your email"
                      maxLength={254}
                      required
                    />
                  </div>

                </div>

                <div className="form-row">

                  <div className="form-group">
                    <label htmlFor="phone">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      placeholder="+91 XXXXX XXXXX"
                      maxLength={20}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject">Enquiry Type *</label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select enquiry type
                      </option>
                      <option>Institutional Journal Supply</option>
                      <option>Academic E-Book Publishing</option>
                      <option>Printed Book Distribution</option>
                      <option>Digital Book Distribution</option>
                      <option>Other Enquiry</option>
                    </select>
                  </div>

                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    placeholder="Tell us about your requirements..."
                    maxLength={5000}
                    required
                  />
                </div>

                {error && (
                  <p className="form-error" role="alert">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-primary submit-btn"
                  disabled={loading}
                >
                  {loading ? (
                    "Submitting..."
                  ) : (
                    <>
                      Submit Enquiry <Send size={17} />
                    </>
                  )}
                </button>

                <p className="form-disclaimer">
                  * Required fields
                </p>

              </form>

            )}

          </div>

        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="contact-bottom">
        <div className="section-container">

          <h2>
            Your Academic Resource Partner.
            <span> Just a Message Away.</span>
          </h2>

          <Link to="/services" className="btn-light">
            Explore Our Services <ArrowUpRight size={18} />
          </Link>

        </div>
      </section>
    </>
  );
}

export default Contact;
