import "./Foooter.css";
export const Footer = () => {
  return (
    <footer>
        <div className="footer-contact">
          <h3>Contact</h3>
          <p>Email: support@moviehub.com</p>
          <p>Phone: +1 800 123 4567</p>
        </div>


      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Movie Hub. All rights reserved.</p>
      </div>
    </footer>
  )
}
