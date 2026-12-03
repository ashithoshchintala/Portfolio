import Skills from './Skills';
import Education from './Education';
import SectionHeading from './SectionHeading';
export default function About() {
  return <section id="about" className="section section-tinted" tabIndex={-1}><div className="container"><SectionHeading number="04" label="ABOUT & CAPABILITIES" title="Curiosity, with a practical side." />
    <div className="about-intro"><p>I’m an AI/ML engineer and data analyst based in Hyderabad. My work spans explainable predictive models, noise-resilient deep learning, and retrieval systems that connect language models with documents.</p><p>Alongside hands-on engineering, I’m currently pursuing a hybrid M.Tech in Artificial Intelligence and Data Science at IIT Patna. My research has led to two IEEE publications in sound classification and medical image enhancement.</p></div><Skills /><Education />
  </div></section>;
}

