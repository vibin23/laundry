import React from "react";
import { Col, Container, Image, Row } from "react-bootstrap";
import Typography from "@mui/material/Typography";
import "./hero.css";
import { Box } from "@mui/material";
import { Height, WidthFull } from "@mui/icons-material";
import icon1 from "../../Images/icon_4.png";
import icon2 from "../../Images/icon_3.png";
import icon3 from "../../Images/icon_2.png";
import icon4 from "../../Images/icon_1.png";
import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <section className="hero">
      <Container className="container-fluid">
        <main>
          <h3>SuperLaundry</h3>
          <h1>
            {" "}
            INDIA’S NO. 1 LAUNDRY & DRY-CLEANING <br></br>BRAND FROM AN IITIAN
          </h1>
          <button id="downloadBtn">BOOK ONLINE</button>
          <Link to="/shop">
            <button>Now</button>{" "}
          </Link>

          <p>
            narrated by <br></br>David Attenborough
          </p>
          <div id="chameleon"></div>
        </main>
      </Container>
    </section>
  );
}
