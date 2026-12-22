import "./footer.css";

function Footer() {
  return (
    <footer className="footer flex">
      <ul className="flex">
        <li>
          <a href="#hero">About</a>
        </li>
        <li>
          <a href="#Projects">Projects</a>
        </li>
        <li>
          <a href="#contact">Contact</a>
        </li>
      </ul>
      <p className="subtitle">
        © {new Date().getFullYear()} Rasha Solia
      </p>
    </footer>
  );
}

export default Footer;
