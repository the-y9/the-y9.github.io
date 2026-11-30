const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/the-y9" },
  { label: "GitHub", href: "https://github.com/the-y9" },
  { label: "Kaggle", href: "https://www.kaggle.com/iitm21f1006461" },
  { label: "Medium", href: "https://medium.com/@ymishra975" },
];

export default function Footer() {
  return (
    <footer id="Connect" className="footer">
      <div className="container glass footer-inner">
        <div>
          <h2>Let's connect</h2>
          <a className="email" href="mailto:yashofc9@gmail.com">yashofc9@gmail.com</a>
        </div>
        <div className="socials">
          {socials.map((s) => (
            <a key={s.label} className="chip" href={s.href} target="_blank" rel="noreferrer">{s.label}</a>
          ))}
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Yash Mishra</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}
