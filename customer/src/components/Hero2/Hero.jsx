import React from "react";
import { Link } from "react-router-dom";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import "./hero2.css";

export default function Hero() {
  return (
    <section className="hero2">
      <Box className="hero2-container">
        <div className="content">
          <Typography className="pp" component="h1" variant="h5">
            Book Your Laundry
            <br />
          </Typography>
          <p className="pp">
            Now you can book your laundry online and avail free home delivery,
            pickup services based on your choice.
          </p>
          <Link to="/shop">
            <button className="btn">BOOK ONLINE</button>
          </Link>
        </div>
      </Box>
    </section>
  );
}
