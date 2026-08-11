import { Container, Row, Col } from "react-bootstrap";
import { MailchimpForm } from "./MailchimpForm";
import navIcon1 from "../assets/img/nav-icon1.svg";
import navIcon2 from "../assets/img/nav-icon2.svg";
import navIcon3 from "../assets/img/nav-icon3.svg";

export const Footer = () => {
  return (
    <footer className="footer">
      <Container>
        <Row className="align-items-center">
          <MailchimpForm />
          <Col size={12} sm={6}>
            {/* <img src={logo} alt="Logo" /> */}
            <h1 style={{color:"white", fontFamily:"initial"}}>HARAN</h1>
          </Col>
          <Col size={12} sm={6} className="text-center text-sm-end">
            <div className="social-icon">
              <a href="https://www.linkedin.com/in/m-haran-7b79202a2?utm_source=share_via&utm_content=profile&utm_medium=member_android"><img src={navIcon1} alt="Icon" /></a>
              <a href="#"><img src={navIcon2} alt="Icon" /></a>
              <a href="#"><img src={navIcon3} alt="Icon" /></a>
            </div>
            <p>I’m a MERN Stack Developer</p>
            <p>Skill/Success/Journey</p>
            <p>Gmail-haranm2005@gmail.com</p>
            <p>ph no:7530008216/9500785661</p>
          </Col>
        </Row>
      </Container>
    </footer>
  )
}
