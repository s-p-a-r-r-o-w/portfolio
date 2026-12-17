import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <a href={`mailto:${profile.email}`}>Email</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        <a href={profile.resumeUrl} target="_blank" rel="noreferrer">Resume PDF</a>
      </div>
      <p>Built by {profile.name} · {new Date().getFullYear()}</p>
    </footer>
  );
}
