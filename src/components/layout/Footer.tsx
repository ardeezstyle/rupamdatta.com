export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer__text">© {new Date().getFullYear()} Rupam Datta</p>
        {/* <p className="footer__text">
          Experiments & UI demos →{' '}
          <a
            href="https://mydemos.co.in"
            target="_blank"
            rel="noopener noreferrer"
          >
            mydemos.co.in
          </a>
        </p> */}
      </div>
    </footer>
  )
}
