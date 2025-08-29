import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import axios from "axios";
import { styled } from "@mui/material/styles";
import {
  Grid,
  Paper,
  Box,
  TextField,
  Card,
  Button,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
} from "@mui/material";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import { useNavigate } from "react-router-dom";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

const service_product = ["Shirt", "T-Shirt", "Saree", "Kurtha", "Pants"];

const Book = () => {
  const navigate = useNavigate();
  const [selectPay, setSelectPay] = useState("");
  const [details, setDetails] = useState({});
  const [cartData, setCartData] = useState([]);
  const [Token, setToken] = useState("");
  const [formFields, setFormFields] = useState([
    { categoryId: "", productId: "", service_product: "", quantity: 1 },
  ]);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!localStorage.getItem("Token")) {
      navigate("/login");
    } else {
      const token = JSON.parse(localStorage.getItem("Token"));
      setToken(token);

      axios
        .get("http://localhost:4000/admin/getAllProducts")
        .then((response) => {
          setProducts(response.data);
        })
        .catch((error) => {
          console.log(error);
        });

      axios
        .get("http://localhost:4000/admin/getAllCategories")
        .then((response) => {
          setCategories(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
  }, [navigate]);

  const HandleChange = (e) => {
    if (e?.target?.value === "upi" || e?.target?.value === "cash") {
      setSelectPay(e?.target?.value);
    }
    setDetails({ ...details, [e.target.name]: e.target.value });
  };

  const handleAddFields = () => {
    setFormFields([
      ...formFields,
      { categoryId: "", productId: "", service_product: "", quantity: 1 },
    ]);
  };

  const handleRemoveFields = (index) => {
    const fields = [...formFields];
    fields.splice(index, 1);
    setFormFields(fields);
  };

  const handleChange = (index, event) => {
    const fields = [...formFields];
    fields[index][event.target.name] = event.target.value;
    setFormFields(fields);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  const [totalPrice, setTotalPrice] = useState(0);

  useEffect(() => {
    const newTotalPrice = formFields.reduce((price, field) => {
      const product = products.find((p) => p._id === field.productId);
      return product ? price + field.quantity * product.price : price;
    }, 0);
    setTotalPrice(newTotalPrice);
  }, [formFields, products]);

  const HandleOrder = () => {
    if (
      details?.trans_id === "" ||
      (details?.trans_id == null && details?.paymethod !== "cash")
    ) {
      alert("Please fill the transaction id!");
      return;
    }

    const orderData = {
      ...details,
      products: formFields.map((field) => ({
        productId: field.productId,
        quantity: field.quantity,
        service_product: field.service_product,
        total:
          products.find((p) => p._id === field.productId).price *
          field.quantity,
      })),
      totalPrice,
    };

    axios
      .post("http://localhost:4000/customer/insertorder", orderData, {
        headers: { "auth-token": Token },
      })
      .then((res) => {
        if (res.data.success === true) {
          toast.success(res.data.message);
          navigate("/thankyou");
        } else {
          toast.error(res.data.message);
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <section className="cart-items">
      <Box sx={{ width: "100%", padding: 5 }}>
        <Card style={{ padding: "20px" }}>
          <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <h5 style={{ fontFamily: "fantasy" }}>Book Service</h5>
          </Box>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <Card sx={{ padding: 2 }}>
                <h4 style={{ textAlign: "center", fontFamily: "fantasy" }}>
                  Your Personal Details
                </h4>
                <Box sx={{ display: "flex", flexDirection: "column" }}>
                  <TextField
                    style={{ marginBottom: "16px" }}
                    variant="outlined"
                    onChange={HandleChange}
                    name="name"
                    label="Name"
                    required
                    fullWidth
                  />
                  <TextField
                    style={{ marginBottom: "16px" }}
                    type="email"
                    name="email"
                    onChange={HandleChange}
                    variant="outlined"
                    label="Email"
                    required
                    fullWidth
                  />
                  <TextField
                    style={{ marginBottom: "16px" }}
                    type="number"
                    name="phone"
                    onChange={HandleChange}
                    variant="outlined"
                    label="Phone number"
                    required
                    fullWidth
                  />
                  <TextField
                    style={{ marginBottom: "16px" }}
                    variant="outlined"
                    name="address"
                    onChange={HandleChange}
                    label="Address"
                    required
                    fullWidth
                  />
                  <TextField
                    style={{ marginBottom: "16px" }}
                    variant="outlined"
                    name="state"
                    onChange={HandleChange}
                    label="State"
                    required
                    fullWidth
                  />
                  <TextField
                    style={{ marginBottom: "16px" }}
                    type="number"
                    name="pincode"
                    onChange={HandleChange}
                    variant="outlined"
                    label="Pincode"
                    required
                    fullWidth
                  />
                </Box>
              </Card>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Card sx={{ padding: 2 }}>
                <h4 style={{ textAlign: "center", fontFamily: "fantasy" }}>
                  Select Service
                </h4>
                <hr />
                <form onSubmit={handleSubmit} className="dynamic-form">
                  {formFields.map((field, index) => {
                    const category = categories.find(
                      (cat) => cat._id === field.categoryId
                    );

                    return (
                      <Grid container spacing={2} key={index}>
                        <Grid item xs={12}>
                          <FormControl fullWidth>
                            <InputLabel>Category</InputLabel>
                            <Select
                              name="categoryId"
                              value={field.categoryId}
                              onChange={(event) => handleChange(index, event)}
                              required
                              fullWidth
                              label="Category"
                            >
                              <MenuItem value="">
                                <em>Select a category</em>
                              </MenuItem>
                              {categories.map((category) => (
                                <MenuItem
                                  key={category._id}
                                  value={category._id}
                                >
                                  {category.title}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                          <FormControl fullWidth>
                            <InputLabel>Services</InputLabel>
                            <Select
                              name="productId"
                              value={field.productId}
                              onChange={(event) => handleChange(index, event)}
                              required
                              fullWidth
                              label="Product"
                            >
                              <MenuItem value="">
                                <em>Select a Service</em>
                              </MenuItem>
                              {products
                                .filter(
                                  (product) =>
                                    product.category_id._id === field.categoryId
                                )
                                .map((product) => (
                                  <MenuItem
                                    key={product._id}
                                    value={product._id}
                                  >
                                    {product.title}
                                  </MenuItem>
                                ))}
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                          <FormControl fullWidth>
                            <InputLabel>Service Items</InputLabel>
                            <Select
                              name="service_product"
                              value={field.service_product}
                              onChange={(event) => handleChange(index, event)}
                              required
                              fullWidth
                              label="Service Product"
                            >
                              <MenuItem value="">
                                <em>Select a Service Item</em>
                              </MenuItem>
                              {service_product.map((item) => (
                                <MenuItem key={item} value={item}>
                                  {item}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                          <TextField
                            type="number"
                            name="quantity"
                            value={field.quantity}
                            onChange={(event) => handleChange(index, event)}
                            variant="outlined"
                            label="Quantity"
                            fullWidth
                            required
                          />
                        </Grid>
                        <Grid item xs={12}>
                          <Button
                            type="button"
                            onClick={() => handleRemoveFields(index)}
                            variant="contained"
                            color="error"
                          >
                            Remove
                          </Button>
                        </Grid>
                      </Grid>
                    );
                  })}
                  <Button
                    type="button"
                    onClick={handleAddFields}
                    variant="contained"
                    color="primary"
                  >
                    Add More Services
                  </Button>
                </form>
              </Card>
            </Grid>
          </Grid>
          <Grid container spacing={3} sx={{ marginTop: 3 }}>
            <Grid item xs={12}>
              <Card sx={{ padding: 2 }}>
                <h4 style={{ textAlign: "center", fontFamily: "fantasy" }}>
                  Payment Details
                </h4>
                <hr />
                {/* <TextField
                  style={{ marginBottom: "16px" }}
                  variant="outlined"
                  name="trans_id"
                  onChange={HandleChange}
                  label="Transaction ID (if applicable)"
                  fullWidth
                /> */}
               <FormControl>
              <RadioGroup
                aria-labelledby="demo-radio-buttons-group-label"
                defaultValue="female"
                name="radio-buttons-group"
              >
                <FormControlLabel
                  value="upi"
                  name="paymethod"
                  onChange={HandleChange}
                  control={<Radio />}
                  label="Upi"
                />
                {selectPay === "upi" && (
                  <Grid
                    item
                    xs={12}
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      padding: 5,
                    }}
                  >
                    <Box sx={{ display: "flex", flexDirection: "column" }}>
                      <img
                        src="https://img.freepik.com/premium-vector/qr-code_578229-236.jpg?size=626&ext=jpg&ga=GA1.1.91097837.1700988374&semt=ais"
                        alt=""
                      />
                      <TextField
                        sx={{ mt: 2 }}
                        name="trans_id"
                        onChange={HandleChange}
                        variant="outlined"
                        label="Transaction Id"
                      />
                    </Box>
                  </Grid>
                )}
                <Box>
                  <Box>
                    <FormControlLabel
                      value="cash"
                      name="paymethod"
                      control={<Radio />}
                      onChange={HandleChange}
                      label="Cash"
                    />
                    {selectPay === "cash" && (
                      <small
                        style={{
                          fontWeight: "bolder",
                          fontSize: "10px",
                          color: "green",
                        }}
                      >
                        Pay After Receive Item
                      </small>
                    )}
                  </Box>
                </Box>
              </RadioGroup>
            </FormControl>
                <h4>Total Price: ₹{totalPrice}</h4>
              </Card>
            </Grid>
          </Grid>
          <Button
            type="button"
            onClick={HandleOrder}
            variant="contained"
            color="primary"
            style={{ marginTop: "20px" }}
          >
            Place Order
          </Button>
        </Card>
      </Box>
    </section>
  );
};

export default Book;
