import { useState } from "react";
import "./App.css";

const API_URL = "https://portfolio-apiss.onrender.com/api/contact";
const initialForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const gmailPattern = /^[A-Za-z0-9._%+-]+@gmail[.]com$/;
    if (!gmailPattern.test(form.email.trim())) {
      setError(
        "Please enter a valid Gmail address ending with @gmail.com."
      );
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...form,
          email: form.email.trim(),
        }),
      });

      const responseText = await response.text();

      if (!response.ok) {
        let message = "Unable to send your message. Please try again.";

        try {
          const data = JSON.parse(responseText);
          message = data.message || message;

          if (data.errors?.length) {
            message = data.errors[0].defaultMessage || message;
          }
        } catch {
          // Use default error message.
        }

        throw new Error(message);
      }

      setSuccess(
        "Thank you! Your message has been sent successfully."
      );

      setForm(initialForm);

    } catch (err) {
      setError(
        err.message || "Unable to connect. Please try again later."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="portfolio">

      {/* NAVIGATION */}

      <header className="header">

        <a href="#home" className="logo">
          Srinithi<span>.</span>
        </a>

        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#experience">Experience</a>
          <a href="#internship">Internship</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact" className="nav-button">
            Contact Me
          </a>
        </nav>

      </header>


      {/* HOME */}

      <section className="hero" id="home">

        <div className="hero-left">

          <div className="availability">
            <span className="status-dot"></span>
            Currently working at JB Portals
          </div>

          <p className="eyebrow">HELLO, I'M</p>

          <h1>
            Srinithi
            <br />
            <span>Ashokan.</span>
          </h1>

          <h2>Java Full Stack Developer</h2>

          <p className="hero-description">
            I enjoy building modern web applications,
            developing useful APIs and creating practical
            digital solutions using modern technologies.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="btn btn-primary">
              Explore My Work ↗
            </a>

            <a
              href="/resume.pdf"
              download
              className="btn btn-outline"
            >
              Download Resume ↓
            </a>

          </div>

          <div className="social-links">

            <a
              href="https://github.com/srinithiashoka"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="#contact">Contact ↗</a>

          </div>

          <div className="hero-details">

            <div className="hero-detail">
              <span>CURRENT ROLE</span>
              <strong>Developer</strong>
              <small>JB Portals · July 2025 – Present</small>
            </div>

            <div className="hero-detail">
              <span>TECHNOLOGIES</span>
              <strong>Java · Spring Boot · React</strong>
              <small>TypeScript · Node.js</small>
            </div>

            <div className="hero-detail">
              <span>DEVELOPMENT FOCUS</span>
              <strong>Full Stack Applications</strong>
              <small>Application & API Development</small>
            </div>

          </div>

        </div>

        <div className="hero-right">

          <div className="photo-frame">
            <img
              src="/pro.png"
              alt="Srinithi Ashokan"
              className="profile-photo"
            />
          </div>

          <div className="role-card">
            <span className="status-dot"></span>
            <div>
              <strong>Developer</strong>
              <small>JB Portals</small>
            </div>
          </div>

        </div>

        <div className="scroll-text">
          SCROLL TO EXPLORE ↓
        </div>

      </section>


      {/* ABOUT */}

      <section className="section" id="about">

        <div className="section-heading">
          <p className="section-label">01 / ABOUT ME</p>
          <h2>
            Get to know <span>me.</span>
          </h2>
        </div>

        <div className="about-layout">

          <div className="about-main">

            <h3>
              Passionate about building applications
              that solve real-world problems.
            </h3>

            <p>
              I'm a Java Full Stack Developer interested in
              application development, API design and
              creating clean, user-friendly experiences.
            </p>

            <p>
              I enjoy working with Java, Spring Boot,
              React, TypeScript and Node.js. I continuously
              improve my skills by learning new technologies
              and building practical projects.
            </p>

          </div>

          <div className="about-cards">

            <div className="about-card">
              <span>01</span>
              <h3>Problem Solving</h3>
              <p>
                Finding practical solutions to development challenges.
              </p>
            </div>

            <div className="about-card">
              <span>02</span>
              <h3>Continuous Learning</h3>
              <p>
                Improving technical knowledge through hands-on practice.
              </p>
            </div>

            <div className="about-card">
              <span>03</span>
              <h3>Application Development</h3>
              <p>
                Turning ideas into useful digital applications.
              </p>
            </div>

          </div>

        </div>

      </section>



{/* PROFESSIONAL EXPERIENCE */}

<section className="section" id="experience">

  <div className="section-heading">
    <p className="section-label">02 / EXPERIENCE</p>
    <h2>My professional <span>journey.</span></h2>
    <p className="section-description">
      Building applications and contributing to software quality
      through development and testing.
    </p>
  </div>

  <div className="experience-card">

    <div className="experience-period">
      <span className="status-dot"></span>
      <p>JULY 2025 – PRESENT</p>
    </div>

    <div className="experience-content">

      <p className="section-label">PROFESSIONAL EXPERIENCE</p>
      <h3>Developer</h3>
      <h4>JB Portals</h4>

      <p>
        Contributing to real-world application development
        and software testing, with a focus on application
        functionality and user experience.
      </p>

      {/* TASK BOARD */}

      <div className="work-project">

        <div className="project-top">
          <span>01 / APPLICATION DEVELOPMENT</span>
          <span>TASK BOARD</span>
        </div>

        <h3>Task Board</h3>

        <p>
          Contributed to an employee task management application
          supporting attendance, leave management and daily
          work tracking.
        </p>

        <div className="tags">
          <span>Attendance Tracking</span>
          <span>Leave Management</span>
          <span>Task Management</span>
          <span>Employee Management</span>
        </div>

      </div>

      {/* INSTELLO */}

      <div className="work-project">

        <div className="project-top">
          <span>02 / SOFTWARE TESTING</span>
          <span>INSTELLO</span>
        </div>

        <h3>Instello – College Management Application</h3>

        <p>
          Performing end-to-end manual testing of college
          management features by preparing test cases and
          validating application workflows.
        </p>

        <h4>Key Responsibilities</h4>

        <ul className="work-list">
          <li>Prepare and execute manual test cases.</li>
          <li>Validate application workflows and functionality.</li>
          <li>Perform positive, negative and UI testing.</li>
          <li>Verify field validations and error messages.</li>
          <li>Identify and report application issues.</li>
        </ul>

        <div className="tags">
          <span>Manual Testing</span>
          <span>Functional Testing</span>
          <span>UI Testing</span>
          <span>End-to-End Testing</span>
          <span>Bug Reporting</span>
        </div>

      </div>

    </div>

  </div>

</section>


      {/* COLLEGE INTERNSHIP */}

      <section className="section" id="internship">

        <div className="section-heading">

          <p className="section-label">03 / INTERNSHIP</p>

          <h2>
            My learning <span>journey.</span>
          </h2>

          <p className="section-description">
            My college internship experience and practical
            exposure to software development.
          </p>

        </div>

        <div className="experience-card">

          <div className="experience-period">
            <span className="status-dot"></span>
            <p>3 MONTHS · COLLEGE INTERNSHIP</p>
          </div>

          <div className="experience-content">

            <p className="section-label">
              INTERNSHIP EXPERIENCE
            </p>

            <h3>Java Full Stack Development Intern</h3>

            <h4>Company Name (Update Later)</h4>

            <p>
              Completed a college internship focused on Java
              Full Stack Development, gaining practical
              experience in web application development,
              database management and application functionality.
            </p>

            <h4>My Learning & Contributions</h4>

            <ul className="work-list">
              <li>Developed web pages using HTML and CSS.</li>
              <li>Worked with Java programming concepts.</li>
              <li>Learned to develop application features.</li>
              <li>Worked with MySQL database operations.</li>
              <li>Understood application development workflows.</li>
              <li>Practiced debugging and problem-solving.</li>
            </ul>

            <div className="tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>MySQL</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>

          </div>

        </div>

      </section>


      {/* SKILLS */}

      <section className="section" id="skills">

        <div className="section-heading">

          <p className="section-label">04 / SKILLS</p>

          <h2>
            Technologies I <span>work with.</span>
          </h2>

          <p className="section-description">
            Technologies and tools I have learned and used
            during development and testing.
          </p>

        </div>

        <div className="about-cards">

          <div className="about-card">
            <span>01</span>
            <h3>Programming</h3>
            <div className="tags">
              <span>Java</span>
              <span>JavaScript</span>
              <span>TypeScript</span>
            </div>
          </div>

          <div className="about-card">
            <span>02</span>
            <h3>Application Development</h3>
            <div className="tags">
              <span>Spring Boot</span>
              <span>React</span>
              <span>Node.js</span>
              <span>Hibernate</span>
              <span>JSP</span>
              <span>Servlets</span>
            </div>
          </div>

          <div className="about-card">
            <span>03</span>
            <h3>Database</h3>
            <div className="tags">
              <span>MySQL</span>
              <span>MongoDB</span>
              <span>PostgreSQL</span>
            </div>
          </div>

          <div className="about-card">
            <span>04</span>
            <h3>Web Technologies</h3>
            <div className="tags">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>
          </div>

          <div className="about-card">
            <span>05</span>
            <h3>Testing</h3>
            <div className="tags">
              <span>Manual Testing</span>
              <span>Functional Testing</span>
              <span>UI Testing</span>
              <span>Test Case Design</span>
            </div>
          </div>

          <div className="about-card">
            <span>06</span>
            <h3>Tools</h3>
            <div className="tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>Postman</span>
              <span>VS Code</span>
            </div>
          </div>

        </div>

      </section>


      {/* PROJECTS */}

      <section className="section" id="projects">

        <div className="section-heading">

          <p className="section-label">05 / PROJECTS</p>

          <h2>
            Some things I've <span>built.</span>
          </h2>

          <p className="section-description">
            A selection of academic and personal projects
            showcasing my development skills.
          </p>

        </div>

        <div className="projects-grid">


          {/* PROJECT 01 */}

          <article className="project-card">

            <div className="project-top">
              <span>PROJECT 01</span>
              <span>JAVA FULL STACK</span>
            </div>

            <h3>Food Delivery Application</h3>

            <p>
              A food delivery application built to manage
              food items and customer orders through
              a web-based interface.
            </p>

            <div className="tags">
              <span>Java</span>
              <span>JSP</span>
              <span>JDBC</span>
              <span>MySQL</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>

            <a
              className="project-link"
              href="https://github.com/srinithiashoka/FoodDeliveryApp"
              target="_blank"
              rel="noreferrer"
            >
              View GitHub Repository ↗
            </a>

          </article>


          {/* PROJECT 02 */}

          <article className="project-card">

            <div className="project-top">
              <span>PROJECT 02</span>
              <span>PERSONAL PROJECT</span>
            </div>

            <h3>Personal Developer Portfolio</h3>

            <p>
              A responsive personal portfolio featuring
              professional information, experience, projects
              and a contact form with email notifications.
            </p>

            <div className="tags">
              <span>React</span>
              <span>Spring Boot</span>
              <span>Java</span>
              <span>REST API</span>
              <span>CSS</span>
            </div>

            <span className="project-link">
              Currently Building
            </span>

          </article>


          {/* PROJECT 03 - FINAL YEAR PROJECT */}

          <article className="project-card">

            <div className="project-top">
              <span>PROJECT 03</span>
              <span>ACADEMIC PROJECT</span>
            </div>

            <h3>Online Student Management System</h3>

            <p>
              A web application designed to manage student
              information, attendance and academic records.
              Administrators can add, update, view and
              manage student details.
            </p>

            <div className="tags">
              <span>Java</span>
              <span>Spring Boot</span>
              <span>React</span>
              <span>MySQL</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>

            <p className="project-link">
              College Final-Year Project · Team Project
            </p>

          </article>

        </div>

      </section>


      {/* EDUCATION */}

      <section className="section" id="education">

        <div className="section-heading">

          <p className="section-label">06 / EDUCATION</p>

          <h2>
            Education & <span>certifications.</span>
          </h2>

        </div>

        <div className="education-card">

          <p className="section-label">EDUCATION</p>

          <h3>Your Degree / Qualification</h3>

          <p>College or University Name</p>

          <small>Graduation Year</small>

        </div>

        <div className="education-card">

          <p className="section-label">CERTIFICATION</p>

          <h3>Java Full Stack Development</h3>

          <p>
            Completed Java Full Stack Development training.
          </p>

        </div>

      </section>


      {/* CONTACT */}

      <section className="section" id="contact">

        <div className="contact-layout">

          <div className="contact-info">

            <p className="section-label">07 / CONTACT</p>

            <h2>
              Let's work
              <br />
              <span>together.</span>
            </h2>

            <p>
              Have an opportunity, a question or an interesting
              project? I'd love to hear from you.
            </p>

            <div className="contact-detail">

              <span>EMAIL</span>

              <a href="mailto:your-email@gmail.com">
                your-email@gmail.com ↗
              </a>

            </div>

            <div className="contact-detail">

              <span>GITHUB</span>

              <a
                href="https://github.com/srinithiashoka"
                target="_blank"
                rel="noreferrer"
              >
                github.com/srinithiashoka ↗
              </a>

            </div>

            <div className="contact-detail">

              <span>LINKEDIN</span>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                Visit my LinkedIn ↗
              </a>

            </div>

          </div>


          {/* CONTACT FORM */}

          <form
            className="contact-form"
            onSubmit={handleSubmit}
          >

            <h3>Send a message</h3>

            <p className="form-subtitle">
              Fill in the details and I'll get back to you.
            </p>

            <div className="form-row">

              <div className="form-group">

                <label htmlFor="name">
                  Full Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                />

              </div>

              <div className="form-group">

                <label htmlFor="email">
                  Gmail Address
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@gmail.com"
                  value={form.email}
                  onChange={handleChange}
                  pattern="[A-Za-z0-9._%+-]+@gmail[.]com"
                                    title="Please enter a valid Gmail address ending with @gmail.com."
                  required
                />

              </div>

            </div>


            <div className="form-group">

              <label htmlFor="subject">
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                type="text"
                placeholder="Enter subject"
                value={form.subject}
                onChange={handleChange}
                required
              />

            </div>


            <div className="form-group">

              <label htmlFor="message">
                Message
              </label>

              <textarea
                id="message"
                name="message"
                rows="5"
                placeholder="Write your message..."
                value={form.message}
                onChange={handleChange}
                minLength="10"
                required
              />

            </div>


            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}

            {success && (
              <p className="form-success" role="status">
                {success}
              </p>
            )}


            <button
              type="submit"
              className="btn btn-primary submit-button"
              disabled={loading}
            >
              {loading ? "Sending..." : "Send Message ↗"}
            </button>

            <p className="form-note">
              Your message will be submitted through my contact application.
            </p>

          </form>

        </div>

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo">
          Srinithi<span>.</span>
        </a>

        <p>
          Designed & built by Srinithi Ashokan.
        </p>

        <a href="#home">
          Back to top ↑
        </a>

      </footer>

    </div>
  );
}

export default App;