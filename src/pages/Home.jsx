import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  AppBar, Toolbar, Typography, Button, Container, Card, CardContent, 
  Box, IconButton, Drawer, List, ListItem, ListItemText, Divider 
} from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { BusAlert, Login, NotificationsActive, Schedule, Security, Support, Menu } from '@mui/icons-material';

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: { main: '#667eea', light: '#764ba2' },
    secondary: { main: '#f093fb' },
  },
  typography: {
    fontFamily: 'Vazir, Arial',
    h1: { 
      fontSize: '2.5rem', 
      fontWeight: 700,
      '@media (max-width:600px)': {
        fontSize: '1.8rem',
      }
    },
    h2: { 
      fontSize: '2rem', 
      fontWeight: 600,
      '@media (max-width:600px)': {
        fontSize: '1.5rem',
      }
    },
    h4: { 
      fontSize: '1.5rem', 
      fontWeight: 600,
      '@media (max-width:600px)': {
        fontSize: '1.2rem',
      }
    },
    h6: { 
      fontSize: '1.1rem', 
      fontWeight: 600,
      '@media (max-width:600px)': {
        fontSize: '0.9rem',
      }
    },
    body1: { 
      fontSize: '0.9rem',
      '@media (max-width:600px)': {
        fontSize: '0.8rem',
      }
    },
  },
});

export default function Home() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (event.type === 'keydown' && (event.key === 'Tab' || event.key === 'Shift')) {
      return;
    }
    setDrawerOpen(open);
  };

  return (
    <ThemeProvider theme={theme}>
      <div dir="rtl" style={{ fontFamily: 'Vazir', fontSize: '14px' }}>
        
        {/* هدر */}
        <AppBar position="fixed" sx={{ 
          background: 'linear-gradient(135deg,rgb(148, 156, 192) 0%, #764ba2 100%)',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
        }}>
          <Toolbar sx={{ 
            py: { xs: 1, md: 0 },
            minHeight: { xs: '60px', md: '64px' } 
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
              <IconButton 
                color="inherit" 
                onClick={toggleDrawer(true)}
                sx={{ 
                  mr: { xs: 1, md: 2 }, 
                  fontSize: { xs: '24px', md: '30px' },
                }}
              >
                <Menu sx={{ fontSize: 'inherit' }} />
              </IconButton>
              
              <BusAlert sx={{ 
                fontSize: { xs: 20, md: 30 },
                animation: 'rotateBus 4s linear infinite'
              }} />
              
              <Typography variant="h4" component="div" sx={{ 
                fontWeight: 700,
                textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                mr: { xs: 1, md: 2 },
                fontSize: { xs: '1rem', md: '1.5rem' }
              }}>
                سامانه رسا
              </Typography>

              <Box sx={{ 
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                mr: 3
              }}>
                <Button 
                  color="inherit" 
                  sx={{ 
                    fontSize: '0.9rem', 
                    mx: 1.5, 
                    fontWeight: 600 
                  }}
                >
                  خانه
                </Button>
                <Button 
                  color="inherit" 
                  sx={{ 
                    fontSize: '0.9rem', 
                    mx: 1.5, 
                    fontWeight: 600 
                  }}
                >
                  وضعیت ناوگان
                </Button>
                <Button 
                  color="inherit" 
                  sx={{ 
                    fontSize: '0.9rem', 
                    mx: 1.5, 
                    fontWeight: 600 
                  }}
                >
                  درباره ما
                </Button>
                <Button 
                  color="inherit" 
                  sx={{ 
                    fontSize: '0.9rem', 
                    mx: 1.5, 
                    fontWeight: 600 
                  }}
                >
                  تماس با ما
                </Button>
              </Box>
            </Box>

            <Box sx={{ 
              display: 'flex', 
              gap: 1,
              alignItems: 'center'
            }}>
              <Button 
                component={Link}
                to="/login"
                color="inherit" 
                variant="outlined"
                startIcon={<Login />}
                sx={{
                  fontSize: { xs: '0.7rem', md: '0.9rem' },
                  fontWeight: 600,
                  borderWidth: '2px',
                  px: { xs: 1, md: 2 },
                  minWidth: { xs: 'auto', md: '120px' },
                  '&:hover': {
                    borderWidth: '2px',
                    backgroundColor: 'rgba(80, 171, 199, 0.8)',
                  }
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  ورود رانندگان
                </Box>
                <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                  ورود
                </Box>
              </Button>
              
              <Button 
                component={Link}
                to="/register"
                color="inherit" 
                variant="contained"
                sx={{
                  fontSize: { xs: '0.7rem', md: '0.9rem' },
                  fontWeight: 600,
                  px: { xs: 1, md: 2 },
                  minWidth: { xs: 'auto', md: '140px' },
                  background: 'linear-gradient(45deg, #f093fb, #764ba2)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #764ba2, #f093fb)',
                  }
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                  ثبت نام رانندگان
                </Box>
                <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                  ثبت نام
                </Box>
              </Button>
            </Box>
          </Toolbar>
        </AppBar>

        {/* منوی همبرگری */}
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
          sx={{
            '& .MuiPaper-root': {
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              width: { xs: '280px', sm: '320px' }
            }
          }}
        >
          <Box
            sx={{ width: '100%' }}
            role="presentation"
            onClick={toggleDrawer(false)}
            onKeyDown={toggleDrawer(false)}
          >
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
                  fontSize: { xs: '1.1rem', sm: '1.3rem' }
                }}
              >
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
                "حوزه های فعالیت", 
                "سازمان های مرتبط",
                "قوانین و مقررات",
                "گزارشات عملکرد"
              ].map((text) => (
                <ListItem 
                  button 
                  key={text}
                  sx={{
                    textAlign: 'right',
                    direction: 'rtl',
                    py: 1.5,
                    px: 3,
                    margin: '4px 8px',
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      borderRight: '4px solid #4a5fc8',
                      boxShadow: '0 4px 15px rgba(74, 95, 200, 0.4)',
                      transform: 'translateX(-5px)',
                    }
                  }}
                >
                  <ListItemText 
                    primary={text} 
                    primaryTypographyProps={{
                      fontFamily: 'Vazir',
                      fontSize: { xs: '0.9rem', sm: '1rem' },
                      fontWeight: 600,
                      color: 'white'
                    }}
                  />
                </ListItem>
              ))}
            </List>
            
            <Divider sx={{ backgroundColor: 'rgba(255,255,255,0.3)', my: 1 }} />
            
            <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button 
                component={Link}
                to="/login"
                variant="outlined"
                fullWidth
                startIcon={<Login />}
                sx={{
                  color: 'white',
                  borderColor: 'white',
                  borderWidth: '2px',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  py: 1,
                  '&:hover': {
                    borderWidth: '2px',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  }
                }}
              >
                ورود رانندگان
              </Button>
              
              <Button 
                component={Link}
                to="/register"
                variant="contained"
                fullWidth
                sx={{
                  background: 'linear-gradient(45deg, #f093fb, #764ba2)',
                  fontSize: '0.9rem',
                  fontWeight: 600,
                  py: 1,
                  '&:hover': {
                    background: 'linear-gradient(45deg, #764ba2, #f093fb)',
                  }
                }}
              >
                ثبت نام رانندگان
              </Button>
            </Box>
          </Box>
        </Drawer>

        {/* Hero Section */}
        <Box sx={{
background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/images/01.jpg')`,          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          height: { xs: '70vh', md: '100vh' },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          textAlign: 'center',
          pt: 8,
          backgroundColor: '#667eea'
        }}>
          <Container>
            <Typography variant="h1" component="h1" gutterBottom sx={{
              textShadow: '3px 3px 6px rgba(0,0,0,0.5)',
              fontSize: { xs: '1.8rem', sm: '2.2rem', md: '2.8rem', lg: '3.2rem' },
              lineHeight: 1.2,
              mb: { xs: 2, md: 3 }
            }}>
              مدیریت هوشمند، سفرهای مطمئن
            </Typography>
            <Typography variant="h4" gutterBottom sx={{
              mb: 4,
              textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
              fontSize: { xs: '1rem', sm: '1.2rem', md: '1.5rem', lg: '1.8rem' },
              lineHeight: 1.4
            }}>
              سامانه یکپارچه مدیریت ناوگان اتوبوس‌رانی
            </Typography>
            <Box sx={{ 
              mt: { xs: 4, md: 6 },
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              justifyContent: 'center',
              alignItems: 'center',
              gap: 2
            }}>
              <Button 
                component={Link}
                to="/login"
                variant="contained" 
                size="large" 
                sx={{ 
                  background: 'linear-gradient(45deg, #f093fb, rgba(146, 46, 124, 0.8))',
                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                  padding: { xs: '10px 24px', md: '12px 30px' },
                  borderRadius: '50px',
                  fontWeight: 600,
                  boxShadow: '0 8px 25px 0 rgba(26, 2, 5, 0.16)',
                  minWidth: { xs: '200px', sm: 'auto' },
                  '&:hover': {
                    boxShadow: '0 12px 35px 0 rgba(245, 87, 108, 0.5)',
                    background: 'linear-gradient(45deg, rgb(75, 24, 68), rgb(36, 24, 37))'
                  }
                }}
              >
                ورود به پنل کاربری
              </Button>
              <Button 
                component={Link}
                to="/register"
                variant="outlined" 
                size="large" 
                sx={{ 
                  color: 'white', 
                  borderColor: 'white',
                  borderWidth: '2px',
                  fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                  padding: { xs: '10px 24px', md: '12px 30px' },
                  borderRadius: '50px',
                  fontWeight: 600,
                  minWidth: { xs: '200px', sm: 'auto' },
                  '&:hover': {
                    backgroundColor: 'rgba(58, 19, 55, 0.22)',
                    borderColor: '#f093fb',
                    borderWidth: '2px'
                  }
                }}
              >
                ثبت نام رانندگان
              </Button>
            </Box>
          </Container>
        </Box>

        {/* Features Section */}
        <Container sx={{ py: { xs: 6, md: 10 } }}>
          <Typography variant="h2" component="h2" align="center" gutterBottom sx={{
            color: '#667eea',
            mb: { xs: 4, md: 8 },
            fontWeight: 700,
            fontSize: { xs: '1.5rem', sm: '1.8rem', md: '2rem' }
          }}>
            امکانات سامانه
          </Typography>
          
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: { 
              xs: '1fr', 
              sm: '1fr 1fr', 
              md: '1fr 1fr 1fr 1fr' 
            },
            gap: { xs: 3, md: 4 },
            alignItems: 'stretch'
          }}>
            {/* کارت 1 */}
            <Card sx={{ 
              height: '280px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              borderRadius: '20px',
              transition: 'all 0.3s ease',
              '&:hover': { 
                transform: 'translateY(-10px)', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)' 
              }
            }}>
              <CardContent sx={{ 
                textAlign: 'center', 
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2
              }}>
                <Box sx={{ 
                  height: { xs: '60px', sm: '65px', md: '70px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <NotificationsActive sx={{ 
                    fontSize: { xs: 40, sm: 45, md: 50 }, 
                    color: '#667eea' 
                  }} />
                </Box>
                
                <Box sx={{ 
                  height: { xs: '50px', sm: '55px', md: '60px' }, 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%'
                }}>
                  <Typography variant="h5" component="h3" sx={{ 
                    fontWeight: 700, 
                    fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.3rem' },
                    textAlign: 'center',
                    lineHeight: 1.3
                  }}>
                    ثبت هوشمند مرخصی
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  height: { xs: '70px', sm: '75px', md: '80px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <Typography variant="body2" color="text.secondary" sx={{ 
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.85rem' },
                    lineHeight: 1.5,
                    textAlign: 'center'
                  }}>
                    ثبت سریع و آنلاین درخواست مرخصی توسط رانندگان
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {/* کارت 2 */}
            <Card sx={{ 
              height: '280px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              borderRadius: '20px',
              transition: 'all 0.3s ease',
              '&:hover': { 
                transform: 'translateY(-10px)', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)' 
              }
            }}>
              <CardContent sx={{ 
                textAlign: 'center', 
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2
              }}>
                <Box sx={{ 
                  height: { xs: '60px', sm: '65px', md: '70px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <Schedule sx={{ 
                    fontSize: { xs: 40, sm: 45, md: 50 }, 
                    color: '#f5576c' 
                  }} />
                </Box>
                
                <Box sx={{ 
                  height: { xs: '50px', sm: '55px', md: '60px' }, 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%'
                }}>
                  <Typography variant="h5" component="h3" sx={{ 
                    fontWeight: 700, 
                    fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.3rem' },
                    textAlign: 'center',
                    lineHeight: 1.3
                  }}>
                    برنامه‌ریزی هوشمند
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  height: { xs: '70px', sm: '75px', md: '80px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <Typography variant="body2" color="text.secondary" sx={{ 
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.85rem' },
                    lineHeight: 1.5,
                    textAlign: 'center'
                  }}>
                    مدیریت بهینه نوبت‌دهی و برنامه‌ریزی سفرها
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {/* کارت 3 */}
            <Card sx={{ 
              height: '280px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              borderRadius: '20px',
              transition: 'all 0.3s ease',
              '&:hover': { 
                transform: 'translateY(-10px)', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)' 
              }
            }}>
              <CardContent sx={{ 
                textAlign: 'center', 
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2
              }}>
                <Box sx={{ 
                  height: { xs: '60px', sm: '65px', md: '70px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <Security sx={{ 
                    fontSize: { xs: 40, sm: 45, md: 50 }, 
                    color: '#764ba2' 
                  }} />
                </Box>
                
                <Box sx={{ 
                  height: { xs: '50px', sm: '55px', md: '60px' }, 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%'
                }}>
                  <Typography variant="h5" component="h3" sx={{ 
                    fontWeight: 700, 
                    fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.3rem' },
                    textAlign: 'center',
                    lineHeight: 1.3
                  }}>
                    امنیت پیشرفته
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  height: { xs: '70px', sm: '75px', md: '80px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <Typography variant="body2" color="text.secondary" sx={{ 
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.85rem' },
                    lineHeight: 1.5,
                    textAlign: 'center'
                  }}>
                    سیستم احراز هویت دو مرحله‌ای و رمزنگاری داده‌ها
                  </Typography>
                </Box>
              </CardContent>
            </Card>

            {/* کارت 4 */}
            <Card sx={{ 
              height: '280px',
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              borderRadius: '20px',
              transition: 'all 0.3s ease',
              '&:hover': { 
                transform: 'translateY(-10px)', 
                boxShadow: '0 20px 40px rgba(0,0,0,0.15)' 
              }
            }}>
              <CardContent sx={{ 
                textAlign: 'center', 
                p: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 2
              }}>
                <Box sx={{ 
                  height: { xs: '60px', sm: '65px', md: '70px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <Support sx={{ 
                    fontSize: { xs: 40, sm: 45, md: 50 }, 
                    color: '#f093fb' 
                  }} />
                </Box>
                
                <Box sx={{ 
                  height: { xs: '50px', sm: '55px', md: '60px' }, 
                  display: 'flex', 
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%'
                }}>
                  <Typography variant="h5" component="h3" sx={{ 
                    fontWeight: 700, 
                    fontSize: { xs: '0.9rem', sm: '1.1rem', md: '1.3rem' },
                    textAlign: 'center',
                    lineHeight: 1.3
                  }}>
                    پشتیبانی 24 ساعته
                  </Typography>
                </Box>
                
                <Box sx={{ 
                  height: { xs: '70px', sm: '75px', md: '80px' }, 
                  display: 'flex', 
                  alignItems: 'center' 
                }}>
                  <Typography variant="body2" color="text.secondary" sx={{ 
                    fontSize: { xs: '0.75rem', sm: '0.8rem', md: '0.85rem' },
                    lineHeight: 1.5,
                    textAlign: 'center'
                  }}>
                    پاسخگویی دایمی به مشکلات و سوالات رانندگان
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Container>

        {/* Wave Separator */}
        <Box sx={{ width: '100%', overflow: 'hidden', backgroundColor: 'white' }}>
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" style={{ width: '100%', height: 80, display: 'block' }}>
            <path fill="#667eea" d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z" opacity=".25"></path>
            <path fill="#667eea" d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z" opacity=".5"></path>
            <path fill="#667eea" d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"></path>
          </svg>
        </Box>

        {/* Footer */}
        <Box sx={{ 
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 4, md: 8 },
          textAlign: 'center'
        }}>
          <Container>
            <Typography variant="h4" sx={{ 
              mb: 3, 
              fontWeight: 700, 
              fontSize: { xs: '1.2rem', sm: '1.3rem', md: '1.5rem' } 
            }}>
              سامانه مدیریت ناوگان اتوبوس‌رانی رسا
            </Typography>
            <Typography variant="h6" sx={{ 
              mb: 2, 
              fontSize: { xs: '0.9rem', sm: '1rem', md: '1.1rem' } 
            }}>
              مدیریت هوشمند ناوگان حمل و نقل عمومی
            </Typography>
            <Typography variant="body1" sx={{ 
              mb: 3, 
              fontSize: { xs: '0.8rem', sm: '0.85rem', md: '0.9rem' } 
            }}>
              ارائه بهترین خدمات به رانندگان و مسافران
            </Typography>
            <Typography variant="body1" sx={{ 
              borderTop: '1px solid rgba(255,255,255,0.3)', 
              pt: 3, 
              mt: 3, 
              fontSize: { xs: '0.7rem', sm: '0.75rem', md: '0.8rem' } 
            }}>
              ۱۴۰۳ - ©تمامي حقوق محفوظ است | سامانه رسا
            </Typography>
          </Container>
        </Box>

        <style>{`
          @keyframes rotateBus {
            0% { transform: rotate(0deg); }
            25% { transform: rotate(-5deg); }
            75% { transform: rotate(5deg); }
            100% { transform: rotate(0deg); }
          }
        `}</style>
      </div>
    </ThemeProvider>
  );
}