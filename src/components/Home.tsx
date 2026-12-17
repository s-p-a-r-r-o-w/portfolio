import { Award, ChevronDown, FileText, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { profile, proofStats } from "../data";
import BlurText from "./BlurText";
import BorderGlow from "./BorderGlow";
import GlitchText from "./GlitchText";
import PixelCard from "./PixelCard";
import profileImage from "../assets/ghibli_dp.jpeg";

export default function Home() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-profile">
          <PixelCard
            variant="blue"
            className="w-44 h-44 md:w-52 md:h-52"
          >
            <img
              src={profileImage}
              alt={profile.name}
              className="w-full h-full object-cover"
            />
          </PixelCard>
        </div>

        <a href="#certifications" className="hero-badge">
          <Award size={14} />
          <span>{profile.badgeText}</span>
        </a>

        <p className="hero-greeting">Hi, I'm</p>

        <div className="hero-name-container">
          <BlurText
            text={profile.name}
            delay={120}
            animateBy="words"
            direction="top"
            stepDuration={0.4}
            className="hero-name"
          />
        </div>

        <GlitchText roles={profile.roles} />

        <BlurText
          text={profile.summary}
          delay={40}
          animateBy="words"
          direction="top"
          stepDuration={0.3}
          className="hero-summary"
        />

        <div className="hero-location">
          <MapPin size={16} />
          <span>{profile.location}</span>
        </div>

        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">Explore Systems</a>
          <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="btn btn-outline">
            <FileText size={16} />
            Resume PDF
          </a>
          <a href={`mailto:${profile.email}`} className="btn btn-outline">Get in touch</a>
        </div>

        <div className="hero-socials">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20} /></a>
        </div>

        <div className="proof-strip" aria-label="Impact highlights">
          {proofStats.map((stat) => (
            <BorderGlow key={stat.label} borderRadius={0} className="proof-card">
              <div className="proof-value">{stat.value}</div>
              <div className="proof-label">{stat.label}</div>
              <div className="proof-detail">{stat.detail}</div>
            </BorderGlow>
          ))}
        </div>
      </div>
      <a href="#capabilities" className="scroll-hint" aria-label="Scroll to capabilities">
        <ChevronDown size={24} />
      </a>
    </section>
  );
}
