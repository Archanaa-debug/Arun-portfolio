import { BrainCircuit, Code2, GraduationCap, Lightbulb } from 'lucide-react';
import './About.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <header className="about-heading">
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me</span></h2>
          <p>A little about my background and what I enjoy building.</p>
        </header>

        <div className="about-content">
          <div className="about-description">
            <h3>Turning ideas into useful software.</h3>
            <p>
              I&apos;m a Computer Science and Engineering undergraduate
              passionate about building software and learning how technology
              can solve real-world problems.
            </p>
            <p>
              I work across full-stack development and Java programming, and
              enjoy sharpening my problem-solving skills while exploring
              Machine Learning.
            </p>

            <div className="about-interest">
              <div className="interest-item"><Code2 size={18} /> Full-Stack Development</div>
              <div className="interest-item"><GraduationCap size={18} /> Java Programming</div>
              <div className="interest-item"><Lightbulb size={18} /> Problem Solving</div>
              <div className="interest-item"><BrainCircuit size={18} /> Machine Learning</div>
            </div>
          </div>

          <div className="about-highlights">
            <article className="highlight-card purple">
              <div className="highlight-icon"><GraduationCap /></div>
              <div><h3>CSE</h3><p>Undergraduate</p></div>
            </article>
            <article className="highlight-card cyan">
              <div className="highlight-icon"><Code2 /></div>
              <div><h3>Full-Stack</h3><p>Development</p></div>
            </article>
            <article className="highlight-card orange">
              <div className="highlight-icon"><Lightbulb /></div>
              <div><h3>600+</h3><p>Problems Solved</p></div>
            </article>
            <article className="highlight-card pink">
              <div className="highlight-icon"><BrainCircuit /></div>
              <div><h3>Always</h3><p>Learning and Exploring</p></div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;