import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { Link, useNavigate } from "react-router-dom";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { toast } from "react-toastify";

function Copyright(props) {
  return (
    <Typography
      variant="body2"
      color="text.secondary"
      align="center"
      {...props}
    >
      {"Copyright © "}
      <Link color="inherit" href="https://mui.com/">
        Your Website
      </Link>{" "}
      {new Date().getFullYear()}
      {"."}
    </Typography>
  );
}

// TODO remove, this demo shouldn't need to reset the theme.

const defaultTheme = createTheme();

export default function SignInSide({ setNav, state, cartList, setState }) {
  useEffect(() => {
    setNav(false);
  }, []);
  let navigate = useNavigate();
  const [userInfo, setUserInfo] = useState(null);
  const handleChangeUserInfo = (e) => {
    setUserInfo({ ...userInfo, [e.target.name]: e.target.value });
  };
  const handleSubmit = (e) => {
    axios
      .post(`http://localhost:4000/customer/Login`, userInfo)
      .then(async (res) => {
        if (res.data.success == true) {
          console.log(res.data);
          setNav(true);
          setState(!state);
          localStorage.setItem("user", JSON.stringify(res.data.loggedInUser));
          localStorage.setItem("Token", JSON.stringify(res.data.authToken));
          await navigate("/");
          toast.success(res.data.message);
        } else {
          toast.error(res.data.message);
          // alert(res.data.message);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };
  const Font = {
    fontFamily: "Poppins",
    fontStyle: "normal",
    fontWeight: "700 !important",
    fontSize: "20px",
    lineHeight: "21px",
    color: "rgba(0, 0, 0, 0.7)",
    color: "#fff",
  };
  return (
    <Grid
      container
      component="main"
      sx={{
        height: "100vh",
        backgroundImage:
          "url(https://img.freepik.com/free-photo/interior-clothing-store-with-stylish-merchandise-racks-fashionable-brand-design-casual-wear-modern-boutique-empty-fashion-showroom-shopping-centre-with-elegant-merchandise_482257-65537.jpg?t=st=1722794912~exp=1722798512~hmac=ba47c75d42b9ca105e28b5b486169a0a6b88699354a52a7f13dd75f1ff862fbf&w=826)",
        backgroundRepeat: "no-repeat",
        backgroundColor: (t) =>
          t.palette.mode === "light" ? t.palette.grey[50] : t.palette.grey[900],
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Grid item xs={false} sm={4} md={7} sx={{}} />
      <Grid
        item
        sx={{
          overflow: "hidden",
          height: "70%",
          width: "80%",
          background: "#FFFFFF",
          boxShadow: " 5px 5px 250px #657E96",
          borderRadius: " 50px",
          marginTop: "120px",
          marginLeft: "-100px",
          position: "relative",
          backgroundColor: "#6482ad",
        }}
        xs={12}
        sm={8}
        md={5}
        className="card"
        elevation={6}
        square
      >
        <Box
          sx={{
            my: 8,
            mx: 4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <Typography component="h1" sx={Font} variant="h5">
            Sign in
          </Typography>
          <Box sx={{ mt: 1, backgroundColor: "#6482ad" }}>
            <TextField
              sx={Font}
              onChange={handleChangeUserInfo}
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email Address"
              name="email"
              autoComplete="email"
              autoFocus
            />
            <TextField
              sx={Font}
              onChange={handleChangeUserInfo}
              margin="normal"
              required
              fullWidth
              name="password"
              label="Password"
              type="password"
              id="password"
              autoComplete="current-password"
            />

            <Button
              onClick={handleSubmit}
              fullWidth
              variant="contained"
              sx={{
                mt: 3,
                mb: 2,
                boxShadow: " 5px 5px 250px #657E96",
                borderRadius: " 10px",
                height: "50px",
              }}
            >
              Sign In
            </Button>
            <Grid container>
              {/* <Grid item xs>
                  <Link href="#" variant="body2">
                    Forgot password?
                  </Link>
                </Grid> */}
              <Grid item>
                <Link to={"/register"} variant="body2">
                  {"Don't have an account? Sign Up"}
                </Link>
              </Grid>
            </Grid>
            {/* <Copyright sx={{ mt: 5 }} /> */}
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}
