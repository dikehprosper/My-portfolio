import React from "react";
import Reveal from "./Reveal";

const About: React.FC = () => {
  return (
    <section id='about' className='border-t border-line py-28'>
      <div className='mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-[1fr_2fr] md:gap-16'>
        <Reveal>
          <h2 className='font-serif text-3xl tracking-tight md:text-4xl'>
            About
          </h2>
        </Reveal>

        <div className='space-y-6 text-lg leading-relaxed text-muted'>
          <Reveal delay={80}>
            <p>
              I&apos;m a result-driven Software Engineer with practical
              experience building web applications and backend solutions. I
              specialize in Node.js, Express.js, TypeScript, JavaScript,
              PostgreSQL and MongoDB, with a focus on REST API development and
              scalable backend architecture.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p>
              I enjoy solving engineering problems, designing efficient database
              structures, implementing secure application logic and writing
              maintainable code. I&apos;m also experienced in working with
              modern development tools, testing and deployment workflows.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p>
              I&apos;m passionate about building reliable software,
              collaborating with other engineers, learning from experienced
              teams and contributing to products that solve real-world problems.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default About;
