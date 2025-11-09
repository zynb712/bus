import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  Paper,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Divider,
  Chip,
  useTheme,
  useMediaQuery
} from "@mui/material";
import {
  Menu,
  BusAlert,
  Login,
  ArrowForward,
  DirectionsBus,
  Schedule,
  Security
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";



export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const navigate = useNavigate();
  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

 


  const handleLoginRedirect = () => {
    navigate('/login');
  };

  // ویژگی‌های اصلی سامانه
  const keyFeatures = [
    {
      icon: <DirectionsBus sx={{ fontSize: { xs: 30, sm: 35, md: 40 } }} />,
      title: "مدیریت ناوگان",
      description: "مدیریت هوشمند اتوبوس‌ها و خطوط حمل و نقل عمومی شهری"
    },
    {
      icon: <Schedule sx={{ fontSize: { xs: 30, sm: 35, md: 40 } }} />,
      title: "زمان‌بندی",
      description: "برنامه‌ریزی دقیق تردد اتوبوس‌ها و مدیریت زمان‌بندی"
    },
    {
      icon: <Security sx={{ fontSize: { xs: 30, sm: 35, md: 40 } }} />,
      title: "نظارت امن",
      description: "کنترل و مانیتورینگ لحظه‌ای سامانه و امنیت اطلاعات"
    }
  ];


  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#f8f9fa", // رنگ خاکستری روشن
        fontFamily: 'Vazir, Arial',
        direction: 'rtl'
      }}
    >
      {/* هدر */}
      <AppBar position="fixed" sx={{ 
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
  backdropFilter: 'blur(10px)',
  zIndex: 1300,
}}>
  <Toolbar sx={{ 
    py: 1,
    minHeight: { xs: '56px', sm: '60px' },
    direction: 'rtl'
  }}>
    {/* آیکن منو */}
    <IconButton 
      color="inherit" 
      onClick={toggleDrawer(true)}
      sx={{ 
        fontSize: { xs: '20px', sm: '24px', md: '28px' },
        ml: 2
      }}
    >
      <Menu sx={{ fontSize: 'inherit' }} />
    </IconButton>

    {/* لوگو و نام سامانه */}
    <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
      <BusAlert sx={{ 
        fontSize: { xs: 24, sm: 28, md: 32 },
        animation: 'rotateBus 4s linear infinite',
        ml: 1
      }} />
      
      <Typography variant="h5" component="div" sx={{ 
        fontWeight: 700,
        fontSize: { xs: '1rem', sm: '1.2rem', md: '1.4rem' },
        fontFamily: 'Vazir, Arial'
      }}>
        سامانه رسا
      </Typography>

      <Chip 
        label="وب‌اپ"
        size="small"
        sx={{ 
          backgroundColor: 'rgba(255,255,255,0.2)',
          color: 'white',
          fontWeight: 600,
          fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.8rem' },
          height: { xs: 20, sm: 24, md: 28 },
          mr: 1
        }}
      />
    </Box>
  </Toolbar>
</AppBar>

      {/* منو */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{
          '& .MuiPaper-root': {
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            width: { xs: 280, sm: 320 }
          }
        }}
      >
        <Box sx={{ width: '100%' }} role="presentation">
          <Box sx={{ 
            p: 2, 
            textAlign: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.3)'
          }}>
            <Typography 
              variant="h6" 
              sx={{ 
                color: 'white',
                fontWeight: 700,
                fontSize: { xs: '1rem', sm: '1.1rem' },
                fontFamily: 'Vazir, Arial'
              }}
            >
              منوی سامانه
            </Typography>
          </Box>

          <List sx={{ py: 2 }}>
            {["صفحه اصلی", "درباره سامانه", "راهنما"].map((text, index) => (
              <ListItem 
                button 
                key={index}
                sx={{
                  textAlign: 'right',
                  py: { xs: 1.25, sm: 1.5 },
                  px: 3,
                  margin: '4px 8px',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  }
                }}
              >
                <ListItemText 
                  primary={text} 
                  primaryTypographyProps={{
                    fontFamily: 'Vazir, Arial',
                    fontSize: { xs: '0.85rem', sm: '0.9rem' },
                    fontWeight: 600,
                    color: 'white'
                  }}
                />
              </ListItem>
            ))}
          </List>
          
          <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.3)', my: 1 }} />
          
          <Box sx={{ p: 2 }}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<Login />}
              onClick={handleLoginRedirect}
              sx={{
                background: 'linear-gradient(45deg, #f093fb, #764ba2)',
                fontSize: { xs: '0.8rem', sm: '0.9rem' },
                fontWeight: 600,
                py: { xs: 0.75, sm: 1 },
                fontFamily: 'Vazir, Arial',
                '&:hover': {
                  background: 'linear-gradient(45deg, #764ba2, #f093fb)',
                }
              }}
            >
              ورود به سامانه
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* محتوای اصلی */}
      <Box sx={{ pt: { xs: 9, sm: 10 }, pb: 6 }}>
        <Container maxWidth="lg">
          {/* بخش هیرو */}
          <Paper
            elevation={2}
            sx={{
              p: { xs: 3, sm: 4, md: 5 },
              mb: { xs: 3, sm: 4 },
              textAlign: 'center',
              background: 'white',
              border: '1px solid #e0e0e0',
              borderRadius: 2,
              color: '#333'
            }}
          >
            <BusAlert sx={{ 
              fontSize: { xs: 50, sm: 60, md: 70 }, 
              color: '#667eea', 
              mb: { xs: 1.5, sm: 2 } 
            }} />
            
            <Typography
              variant="h3"
              sx={{
                fontWeight: 800,
                mb: { xs: 1.5, sm: 2 },
                fontSize: { 
                  xs: '1.75rem', 
                  sm: '2.25rem', 
                  md: '2.5rem'
                },
                fontFamily: 'Vazir, Arial',
                lineHeight: 1.2,
                color: '#333'
              }}
            >
              به سامانه رسا خوش آمدید
            </Typography>
            
            <Typography
              variant="h6"
              sx={{
                mb: { xs: 3, sm: 4 },
                fontSize: { 
                  xs: '0.9rem', 
                  sm: '1rem', 
                  md: '1.1rem' 
                },
                lineHeight: 1.6,
                fontFamily: 'Vazir, Arial',
                color: '#666'
              }}
            >
              سامانه یکپارچه مدیریت حمل و نقل عمومی
              <Box component="span" sx={{ 
                display: 'block', 
                fontSize: { xs: '0.8em', sm: '0.85em' }, 
                mt: 1,
                color: '#888'
              }}>
                برای ادامه لطفاً وارد حساب کاربری خود شوید
              </Box>
            </Typography>

            <Button
              variant="contained"
              size="large"
              endIcon={<ArrowForward />}
              onClick={handleLoginRedirect}
              sx={{
                px: { xs: 4, sm: 5, md: 6 },
                py: { xs: 1, sm: 1.25, md: 1.5 },
                fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' },
                fontWeight: 700,
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                fontFamily: 'Vazir, Arial',
                borderRadius: 2,
                minWidth: { xs: '140px', sm: '160px' },
                '&:hover': {
                  background: 'linear-gradient(45deg, #764ba2, #667eea)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)',
                }
              }}
            >
              ورود به سامانه
            </Button>
          </Paper>

          {/* ویژگی‌های کلیدی */}
          <Typography
            variant="h4"
            sx={{
              textAlign: 'center',
              color: '#333',
              mb: { xs: 3, sm: 4 },
              fontWeight: 700,
              fontSize: { 
                xs: '1.5rem', 
                sm: '1.75rem', 
                md: '2rem' 
              },
              fontFamily: 'Vazir, Arial'
            }}
          >
            امکانات سامانه
          </Typography>

          <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: { xs: 3, sm: 4 } }}>
            {keyFeatures.map((feature, index) => (
              <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex' }}>
                <Card
                  sx={{
                    background: 'white',
                    border: '1px solid #e0e0e0',
                    borderRadius: 2,
                    color: '#333',
                    textAlign: 'center',
                    p: { xs: 2, sm: 3 },
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.1)',
                      borderColor: '#667eea',
                    }
                  }}
                >
                  <CardContent sx={{ 
                    p: '0 !important',
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center'
                  }}>
                    <Box sx={{ 
                      mb: { xs: 1.5, sm: 2 },
                      display: 'flex',
                      justifyContent: 'center',
                      color: '#667eea'
                    }}>
                      {feature.icon}
                    </Box>
                    <Typography variant="h6" sx={{ 
                      mb: { xs: 1, sm: 1.5 }, 
                      fontWeight: 700, 
                      fontFamily: 'Vazir, Arial',
                      fontSize: { 
                        xs: '1rem', 
                        sm: '1.1rem', 
                        md: '1.2rem' 
                      },
                      color: '#333'
                    }}>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" sx={{ 
                      fontFamily: 'Vazir, Arial',
                      fontSize: { 
                        xs: '0.8rem', 
                        sm: '0.85rem', 
                        md: '0.9rem' 
                      },
                      lineHeight: 1.6,
                      color: '#666'
                    }}>
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          {/* بخش CTA - چسبیده به کارت‌ها */}
          <Paper
            sx={{
              p: { xs: 3, sm: 4 },
              textAlign: 'center',
              background: 'white',
              border: '1px solid #e0e0e0',
              borderRadius: 2,
              boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
            }}
          >
            <Typography
              variant="h5"
              sx={{
                color: '#333',
                mb: { xs: 2, sm: 3 },
                fontWeight: 700,
                fontSize: { 
                  xs: '1.2rem', 
                  sm: '1.4rem', 
                  md: '1.5rem' 
                },
                fontFamily: 'Vazir, Arial'
              }}
            >
              آماده ورود به سامانه هستید؟
            </Typography>
            
            <Typography
              variant="body1"
              sx={{
                color: '#666',
                mb: { xs: 2, sm: 3 },
                fontSize: { 
                  xs: '0.85rem', 
                  sm: '0.9rem', 
                  md: '1rem' 
                },
                fontFamily: 'Vazir, Arial',
                lineHeight: 1.6
              }}
            >
              همین حالا وارد شوید و از تمامی امکانات سامانه بهره‌مند شوید
            </Typography>
            
            <Button
              variant="contained"
              size="large"
              startIcon={<Login />}
              onClick={handleLoginRedirect}
              sx={{
                px: { xs: 4, sm: 5 },
                py: { xs: 1, sm: 1.25 },
                fontSize: { xs: '0.9rem', sm: '1rem' },
                fontWeight: 700,
                background: 'linear-gradient(45deg, #667eea, #764ba2)',
                fontFamily: 'Vazir, Arial',
                borderRadius: 2,
                minWidth: { xs: '160px', sm: '180px' },
                '&:hover': {
                  background: 'linear-gradient(45deg, #764ba2, #667eea)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(102, 126, 234, 0.3)',
                }
              }}
            >
              شروع کنید
            </Button>
          </Paper>
        </Container>
      </Box>

      {/* فوتر */}
      <Box sx={{ 
        py: { xs: 2, sm: 3 }, 
        background: 'white',
        borderTop: '1px solid #e0e0e0'
      }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center' }}>
            <Typography
              variant="body2"
              sx={{
                color: '#666',
                fontFamily: 'Vazir, Arial',
                mb: 1,
                fontSize: { xs: '0.75rem', sm: '0.8rem' }
              }}
            >
              سامانه مدیریت حمل و نقل عمومی رسا
            </Typography>
            <Typography
              variant="caption"
              sx={{
                color: '#888',
                fontFamily: 'Vazir, Arial',
                fontSize: { xs: '0.7rem', sm: '0.75rem' }
              }}
            >
              © ۱۴۰۳ - کلیه حقوق محفوظ است
            </Typography>
          </Box>
        </Container>
      </Box>
     

      <style>
        {`
          @keyframes rotateBus {
            0% { transform: rotate(0deg); }
            25% { transform: rotate(-5deg); }
            75% { transform: rotate(5deg); }
            100% { transform: rotate(0deg); }
          }
        `}
      </style>
    </Box>
  );
 }