import React, { useEffect } from "react";
import {
  Grid,
  Paper,
  Box,
  TextField,
  Card,
  Button,
  Typography,
  styled,
} from "@mui/material";
import { Fragment, useState } from "react";
import Banner from "../components/Banner/Banner";
import { toast } from "react-toastify";
import { Navigate } from "react-router-dom";
import axios from "axios";
import feed from "../Images/pexels-ann-h-45017-6935076.jpg";
import { useNavigate } from "react-router-dom";

const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(4),
  background: "linear-gradient(135deg, #eceff1, #ffffff)",
  boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
}));

const FeedbackImage = styled("img")(({ theme }) => ({
  height: "80%",
  width: "100%",
  borderRadius: "8px",
  objectFit: "cover",
}));

const FeedbackButton = styled(Button)(({ theme }) => ({
  marginTop: theme.spacing(2),
  width: "100px",
  alignSelf: "center",
  backgroundColor: "#6482ad",
  "&:hover": {
    backgroundColor: "#4a6a8c",
  },
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  "& label.Mui-focused": {
    color: "#6482ad",
  },
  "& .MuiInput-underline:after": {
    borderBottomColor: "#6482ad",
  },
  "& .MuiOutlinedInput-root": {
    "& fieldset": {
      borderColor: "#ccc",
    },
    "&:hover fieldset": {
      borderColor: "#6482ad",
    },
    "&.Mui-focused fieldset": {
      borderColor: "#6482ad",
    },
  },
}));

export default function Feedback() {
  const navigate = useNavigate();

  const [feedInfo, setFeedInfo] = useState(null);
  const [Token, setToken] = useState("");

  const handleChangeFeedInfo = (e) => {
    setFeedInfo({ ...feedInfo, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (!localStorage.getItem("Token")) {
      navigate("/login");
    } else {
      const token = JSON.parse(localStorage.getItem("Token"));
      setToken(token);

    }})
  const handleSubmit = (e) => {
    const token = JSON.parse(localStorage.getItem("Token"));

    axios
      .post(`http://localhost:4000/customer/feedback`, feedInfo, {
        headers: { "auth-token": token },
      })
      .then((response) => {
        console.log(response.data);
        if (response.data.successme === true) {
          Navigate("/");
          toast.success(response.data.message);
        } else {
          toast.error(response.data.message);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <Fragment>
      <Banner title="Feedback" />
      <section className="filter-bar">
        <Box
          sx={{
            width: { xs: "90%", sm: "75%" },
            padding: 5,
            margin: "0 auto",
            borderColor: "ThreeDHighlight",
          }}
        >
          <StyledCard>
            <Typography
              variant="h5"
              component="h5"
              sx={{
                fontFamily: "fantasy",
                textAlign: "center",
                padding: "40px",
              }}
            >
              Feedback
            </Typography>
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6}>
                <FeedbackImage src={feed} alt="Feedback" />
              </Grid>
              <Grid item xs={12} sm={6}>
                <Grid
                  container
                  spacing={3}
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                  }}
                >
                  <Grid item xs={12}>
                    <StyledTextField
                      fullWidth
                      name="title"
                      onChange={handleChangeFeedInfo}
                      variant="outlined"
                      label="Title"
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <StyledTextField
                      fullWidth
                      name="message"
                      onChange={handleChangeFeedInfo}
                      variant="outlined"
                      label="Message"
                      multiline
                      rows={4}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FeedbackButton variant="contained" onClick={handleSubmit}>
                      Submit
                    </FeedbackButton>
                  </Grid>
                </Grid>
              </Grid>
            </Grid>
          </StyledCard>
        </Box>
      </section>
    </Fragment>
  );
}
