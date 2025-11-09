import React, { useState, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Button,
  Container,
  Paper,
  TextField,
  InputAdornment,
  Grid,
  Link,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
  Alert,
  CircularProgress
} from "@mui/material";
import { Menu, Person, Lock, Refresh } from "@mui/icons-material";
import { BusAlert } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import qs from "qs";

export default function LoginPages() {
  // ÝÑã æ æÖÚíÊåÇ
  const [formData, setFormData] = useState({ username: "", password: "", captcha: "" });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // æÖÚíÊ ˜Ç æ ÊáÇÔåÇ
  const [captchaTxt, setCaptchaTxt] = useState("");
  const [captchaSession, setCaptchaSession] = useState("0");
  const [attempts, setAttempts] = useState(0);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const usernameRef = useRef(null);
  const passwordRef = useRef(null);
  const buttonRef = useRef(null);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errorMessage) {
      setErrorMessage("");
    }
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage("");
  
    try {
      const params = {
        UserName: formData.username,
        Password: formData.password,
        CapthaUserInput: formData.captcha || "",
        captchaTxt: captchaTxt || "",
        captchaSession: captchaSession || "0",
      };
  
      console.log("📤 ارسال درخواست به API با params:", params);
  
      const response = await axios.get(
        "http://185.119.242.3:4040/api/LoginApi/ValidUser",
        {
          params, // ✅ اینجا باید params باشه نه payload
          headers: { "Content-Type": "application/json" },
          timeout: 10000,
        }
      );
  
      console.log("📥 پاسخ API:", response.data);
  
      // ذخیرهٔ session جدید اگه سرور برگردوند
      if (response.data?.captchaSession) {
        setCaptchaSession(response.data.captchaSession);
      }
  
      // بررسی پاسخ موفق
      if (typeof response.data === "object" && response.data.Err === 0) {
        console.log("✅ ورود موفق:", response.data.Msg);
        handleSuccessfulLogin();
      } 
      // اگر خروجی کپچا یا رشته‌ای بود (مثل "ABCDE")
      else if (typeof response.data === "string" && response.data.length === 5) {
        console.warn("⚠️ پاسخ کپچا یا کد موقت:", response.data);
        handleFailedLogin("کپچا نیاز است یا اطلاعات ورود اشتباه است.");
      } 
      else {
        console.warn("⚠️ پاسخ غیرمنتظره:", response.data);
        handleFailedLogin("ورود ناموفق — پاسخ غیرمنتظره از سرور.");
      }
  
    } catch (error) {
      console.error("❌ Login error:", error);
      if (error.response) {
        handleFailedLogin(error.response.data?.Msg || "خطا در سرور");
      } else {
        setErrorMessage("خطا در اتصال به سرور");
      }
    } finally {
      setLoading(false);
    }
  };
  

  const handleSuccessfulLogin = () => {
    setErrorMessage("");
    setAttempts(0);
    setShowCaptcha(false);
    setFormData({ username: "", password: "", captcha: "" });
    
    
    localStorage.setItem("authToken", "authenticated");
    localStorage.setItem("userInfo", JSON.stringify({
      UserName: formData.username
    }));
    
    navigate("/Home");
  };


  const handleFailedLogin = (message = "نام کاربری یا رمز عبور اشتباه است") => {
    const newAttempts = attempts + 1;
    setAttempts(newAttempts);
    
    if (newAttempts >= 3) {
      setShowCaptcha(true);
      fetchCaptcha(); // اینجا کپچا جدید بگیر
    }
    
    setErrorMessage(`${message}\nتلاش: ${newAttempts}/3`);
  };


  const fetchCaptcha = async () => {
    console.log("در حال دریافت کپچا از API...");
    try {
      const response = await axios.post("http://185.119.242.3:4040/api/LoginApi/ValidUser", {});
  
      console.log("پاسخ کامل کپچا از سرور:", response.data);
  
      // اگه پاسخ رشته باشه (مثل "ABCD1")
      if (typeof response.data === "string") {
        setCaptchaTxt(response.data);
        setCaptchaSession("0"); // یا شاید نیازی نباشه
      }
  
      // اگه پاسخ آبجکت باشه
      else if (typeof response.data === "object") {
        const captcha =
          response.data?.captchaTxt ||
          response.data?.Msg ||
          response.data?.Captcha ||
          "";
  
        const session =
          response.data?.captchaSession ||
          response.data?.Session ||
          response.data?.sessionId ||
          "0";
  
        console.log("🎯 کپچا دریافتی:", captcha);
        console.log("🧩 سشن کپچا:", session);
  
        setCaptchaTxt(captcha);
        setCaptchaSession(session);
      }
    } catch (error) {
      console.error("❌ خطا در دریافت کپچا:", error);
    }
  };

  const refreshCaptcha = () => {
    fetchCaptcha();
    setFormData({ ...formData, captcha: "" });
  };


  const handleKeyDown = (e, field) => {
    if (e.key === "Enter" || e.key === "ArrowDown") {
      e.preventDefault();
      if (field === "username") passwordRef.current?.focus();
      else if (field === "password") buttonRef.current?.focus();
      else if (field === "button") handleSubmit(e);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (field === "password") usernameRef.current?.focus();
      else if (field === "button") passwordRef.current?.focus();
    }
  };

  const toggleDrawer = (open) => (event) => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) {
      return;
    }
    setDrawerOpen(open);
  };

  return (
    <Box
      sx={{
        fontSize: "16px",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        touchAction: "manipulation",
        WebkitTapHighlightColor: "transparent",
      }}
    >
  
      <AppBar
        position="fixed"
        sx={{
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.37)",
          zIndex: 1300,
        }}
      >
        <Toolbar
          sx={{
            py: { xs: 1, md: 0 },
            minHeight: { xs: "60px", md: "64px" },
            direction: "rtl",
          }}
        >
   
          <IconButton color="inherit" onClick={toggleDrawer(true)} sx={{ fontSize: { xs: "20px", sm: "24px", md: "28px" }, ml: 2 }}>
            <Menu sx={{ fontSize: "inherit" }} />
          </IconButton>

          <Box sx={{ display: "flex", alignItems: "center", flexGrow: 1 }}>
            <BusAlert sx={{ fontSize: { xs: 20, sm: 25, md: 30 }, animation: "rotateBus 4s linear infinite", ml: 1 }} />

            <Typography
              variant="h4"
              component="div"
              sx={{
                fontWeight: 700,
                textShadow: "2px 2px 4px rgba(0,0,0,0.3)",
                fontSize: { xs: "1rem", sm: "1.3rem", md: "1.5rem" },
                fontFamily: "Vazir, Arial",
              }}
            >
              سامانه رسا
            </Typography>

            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", mr: 3 }}>
              <Button color="inherit" sx={{ fontSize: "0.9rem", fontFamily: "Vazir, Arial", mx: 1.5, fontWeight: 600 }}>
                خانه
              </Button>
              <Button color="inherit" sx={{ fontSize: "0.9rem", mx: 1.5, fontWeight: 600, fontFamily: "Vazir, Arial" }}>
                صدای مشتریان
              </Button>
              <Button color="inherit" sx={{ fontSize: "0.9rem", fontFamily: "Vazir, Arial", mx: 1.5, fontWeight: 600 }}>
                درباره ما
              </Button>
              <Button color="inherit" sx={{ fontSize: "0.9rem", fontFamily: "Vazir, Arial", mx: 1.5, fontWeight: 600 }}>
                تماس با ما
              </Button>
            </Box>
          </Box>
        </Toolbar>
      </AppBar>

     
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{
          "& .MuiPaper-root": {
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            width: { xs: 280, sm: 320 },
          },
        }}
      >
        <Box sx={{ width: "100%" }} role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
          <Box sx={{ p: 2, textAlign: "center", borderBottom: "1px solid rgba(255,255,255,0.3)" }}>
            <Typography variant="h6" sx={{ color: "white", fontWeight: 700, fontSize: { xs: "1.1rem", sm: "1.3rem" }, fontFamily: "Vazir, Arial" }}>
              منوی سامانه رسا
            </Typography>
          </Box>

          <List sx={{ py: 2 }}>
            {[
              "خانه",
              "وضعیت ناوگان",
              "درباره ما",
              "تماس با ما",
              "اخبار فراخوان",
              "حوزه ها ی فعالیت",
              "سازمان های مرتبط",
              "قوانین و مقررات",
              "گزارشات عملکرد",
            ].map((text) => (
              <ListItem
                button
                key={text}
                sx={{
                  textAlign: "right",
                  direction: "rtl",
                  py: 1.5,
                  px: 3,
                  margin: "4px 8px",
                  borderRadius: "8px",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    borderRight: "4px solid #4a5fc8",
                    boxShadow: "0 4px 15px rgba(74, 95, 200, 0.4)",
                    transform: "translateX(-5px)",
                  },
                }}
              >
                <ListItemText
                  primary={text}
                  primaryTypographyProps={{
                    fontFamily: "Vazir, Arial",
                    fontSize: { xs: "0.9rem", sm: "1rem" },
                    fontWeight: 600,
                    color: "white",
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

     
      <Container maxWidth="sm" sx={{ pt: 16, pb: 6 }}>
        <Paper
          elevation={12}
          sx={{
            p: { xs: 3, sm: 4, md: 5 },
            borderRadius: 4,
            background: "linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)",
            boxShadow: "0 12px 60px rgba(0,0,0,0.15) !important",
            fontFamily: "Vazir, Arial",
            transition: "transform 0.3s ease-in-out",
            "&:hover": {
              transform: isMobile ? "none" : "scale(1.02)",
            },
          }}
        >
          <Box sx={{ textAlign: "center", mb: 4, fontFamily: "Vazir, Arial" }}>
            <Typography
              variant="h3"
              sx={{
                color: "#667eea",
                fontWeight: 700,
                mb: 2,
                fontFamily: "Vazir, Arial",
                textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
                fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem", lg: "2.6rem", xl: "2.8rem" },
              }}
            >
              ورود به سامانه
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: "#666",
                fontFamily: "Vazir, Arial",
                fontSize: { xs: "0.7rem", sm: "0.8rem", md: "0.9rem", lg: "1rem", xl: "1.1rem" },
              }}
            >
              لطفا اطلاعات خود را به درستی وارد نمایید
                     </Typography>
          </Box>

          {/* äãÇíÔ íÇã ÎØÇ */}
          {errorMessage && (
            <Alert severity="error" sx={{ mb: 2, fontFamily: "Vazir, Arial", whiteSpace: 'pre-line' }}>
              {errorMessage}
            </Alert>
          )}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={3}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  name="username"
                  label="نام کاربری"
                  InputLabelProps={{
                    sx: {
                      color: "black",
                      opacity: 0.65,
                      fontSize: { xs: "12px", sm: "13px", md: "14px" },
                      fontFamily: "Vazir, Arial",
                      textAlign: "center",
                      ml: 1.5,
                      "&.Mui-focused": {
                        color: "#764ba2",
                      },
                    },
                  }}
                  value={formData.username}
                  inputRef={usernameRef}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "username")}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="start">
                        <Person color="primary" sx={{ mr: { xs: 20, sm: 25 } }} />
                      </InputAdornment>
                    ),
                    sx: {
                      fontSize: { xs: "14px", sm: "16px" },
                    },
                  }}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  type="password"
                  name="password"
                  label="رمز عبور"
                  InputLabelProps={{
                    sx: {
                      color: "black",
                      opacity: 0.65,
                      fontSize: { xs: "12px", sm: "13px", md: "14px" },
                      textAlign: "center",
                      fontFamily: "Vazir, Arial",
                      ml: 1.5,
                      "&.Mui-focused": {
                        color: "#764ba2",
                      },
                    },
                  }}
                  value={formData.password}
                  inputRef={passwordRef}
                  onChange={handleChange}
                  onKeyDown={(e) => handleKeyDown(e, "password")}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="start">
                        <Lock color="primary" sx={{ mr: { xs: 20, sm: 25 } }} />
                      </InputAdornment>
                    ),
                    sx: {
                      fontSize: { xs: "14px", sm: "16px" },
                    },
                  }}
                />
              </Grid>

              {showCaptcha && (
                <Grid item xs={12}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, direction: "rtl" }}>
                  
                    <Paper
                      elevation={2}
                      sx={{
                        width: { xs: 120, sm: 140, md: 150 },
                        height: { xs: 45, sm: 48, md: 50 },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "linear-gradient(45deg, #f5f5f5, #e0e0e0)",
                        border: "2px solid #ddd",
                        borderRadius: 1,
                        fontFamily: "monospace",
                        fontSize: { xs: "18px", sm: "20px" },
                        fontWeight: "bold",
                        letterSpacing: "2px",
                        color: "#333",
                        userSelect: "none",
                      }}
                    >
                      {captchaTxt || "-----"}
                    </Paper>

            
                    <IconButton
                      sx={{
                        color: "#667eea",
                        borderRadius: 1,
                        padding: { xs: 0.5, sm: 1 },
                        "&:hover": {
                          transform: "rotate(90deg)",
                          transition: "all 0.3s ease",
                        },
                      }}
                      onClick={refreshCaptcha}
                    >
                      <Refresh sx={{ fontSize: { xs: "30px", sm: "35px", md: "40px" } }} />
                    </IconButton>

                    <TextField
                      type="text"
                      name="captcha"
                      fullWidth
                      label="وارد کردن کپچا"
                      InputLabelProps={{
                        sx: {
                          color: "black",
                          opacity: 0.65,
                          fontSize: { xs: "12px", sm: "13px", md: "14px" },
                          fontFamily: "Vazir, Arial",
                          "&.Mui-focused": {
                            color: "#764ba2",
                          },
                        },
                      }}
                      value={formData.captcha}
                      onChange={handleChange}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          borderRadius: 1,
                          "&.Mui-focused fieldset": {
                            borderColor: "#667eea",
                            borderWidth: "2px",
                          },
                        },
                      }}
                      InputProps={{
                        sx: {
                          textAlign: "center",
                          fontSize: { xs: "14px", sm: "16px" },
                          fontFamily: "Vazir, Arial",
                        },
                      }}
                    />
                  </Box>
                </Grid>
              )}

              <Grid item xs={12} sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Link href="#" underline="hover" color="red" sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem" }, fontFamily: "Vazir, Arial" }}>
                رمز عبور خود را فراموش کرده اید؟
                </Link>
                <Link
                  component="button"
                  type="button"
                  underline="hover"
                  sx={{ fontSize: { xs: "0.8rem", sm: "0.9rem" }, fontFamily: "Vazir, Arial" }}
                  onClick={() => navigate("/register")}
                >
                  ثبت نام
                </Link>
              </Grid>

              <Grid item xs={12} sx={{ display: "flex", justifyContent: "flex-start" }}>
                <Button
                  type="submit"
                  variant="contained"
                  ref={buttonRef}
                  onKeyDown={(e) => handleKeyDown(e, "button")}
                  disabled={loading}
                  sx={{
                    fontSize: { xs: "0.9rem", sm: "1rem", md: "1.1rem" },
                    py: { xs: 1, sm: 1.1, md: 1.2 },
                    px: 2,
                    borderRadius: "12px",
                    letterSpacing: "0.5px",
                    color: "#fff",
                    background: "linear-gradient(145deg, #667eea 0%, #764ba2 100%)",
                    boxShadow: "0 3px 0 #4b5bc7, 0 10px 15px rgba(0,0,0,0.2)",
                    transition: "all 0.18s ease",
                    fontFamily: "Vazir, Arial",
                    width: "160px",
                    position: "relative",
                    left: "-50px",
                    "&:hover": {
                      transform: isMobile ? "none" : "translateY(-2px)",
                      boxShadow: isMobile ? "0 3px 0 #4b5bc7, 0 10px 15px rgba(0,0,0,0.2)" : "0 4px 0 #4b5bc7, 0 15px 20px rgba(0,0,0,0.25)",
                      background: "linear-gradient(145deg, #6a7ff3 0%, #8654c5 100%)",
                    },
                    "&:active": {
                      transform: "translateY(0px)",
                      boxShadow: "0 3px 0 #4b5bc7, 0 5px 10px rgba(0,0,0,0.3)",
                    },
                    "&:disabled": {
                      background: "#cccccc",
                      boxShadow: "none",
                    },
                  }}
                >
                  {loading ? <CircularProgress size={20} sx={{ color: "white" }} /> : "ورود"}
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Paper>
      </Container>

      <style>{`
          @keyframes rotateBus {
            0% { transform: rotate(0deg); }
            25% { transform: rotate(-5deg); }
            75% { transform: rotate(5deg); }
            100% { transform: rotate(0deg); }
          }
        `}</style>
    </Box>
  );
}