import { Outlet, useLocation } from 'react-router-dom';
import { Suspense, useState } from 'react';
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  // CssBaseline,
  useMediaQuery,
  useTheme,
  Menu,
  MenuItem,
  Button
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import Loader from '../Loaders/Loader';
import "../../styles/_overall_website.scss"

type SpecialistLayoutWebProps = {
  permissions: string[];
  handleLogout: () => void;
};

const SpecialistLayoutWeb = ({ permissions, handleLogout }: SpecialistLayoutWebProps) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const location = useLocation();

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const menuItems = [
    { text: 'Specialist Profile', path: '/spc/profile', permission: 'ViewProfile' },
    { text: 'My Activities', path: '/spc/myrequests', permission: 'GetUserJobConsultRequestsStatusList' },
    { text: 'Services', path: '/spc/services', permission: 'GetServiceDetails' },
    // { text: 'Admin', path: '/admin', permission: 'AllPermission' },
  ];

  // Filter menu items based on permissions
  const filteredMenuItems = menuItems.filter(item =>
    permissions.includes(item.permission)
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' , height:'inherit' }}>
      {/* <CssBaseline /> */}

      {/* Top Navigation Bar */}
      <AppBar position="static" className='web-header'>
        <Toolbar>
          <div id="app-logo-wrapper" >
            <div id="app-logo" >

            </div>
          </div>

         <Typography className='overall-header-web' variant="h6" component="div" sx={{ flexGrow: 1 }}>
             <h2>Specialist Portal</h2>
          </Typography>

          {isMobile ? (
            <>
              <IconButton
                size="large"
                edge="end"
                color="inherit"
                aria-label="menu"
                onClick={handleMenuOpen}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                {filteredMenuItems.map((item) => (
                  <MenuItem
                    key={item.text}
                    onClick={handleMenuClose}
                    selected={location.pathname === item.path}
                  >
                    {item.text}
                  </MenuItem>
                ))}
                <MenuItem onClick={handleLogout}>Logout</MenuItem>
              </Menu>
            </>
          ) : (
            <Box sx={{ display: 'flex', gap: 1 }}>
              {filteredMenuItems.map((item) => (
                <Button
                  key={item.text}
                  color="inherit"
                  sx={{
                    textTransform: 'none',
                    fontWeight: location.pathname === item.path ? 'bold' : 'normal',
                    borderBottom: location.pathname === item.path ? '2px solid white' : 'none'
                  }}
                  href={item.path}
                >
                  {item.text}
                </Button>
              ))}
              <Button
                color="inherit"
                onClick={handleLogout}
                sx={{ textTransform: 'none' }}
              >
                Logout
              </Button>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          // p: 3,
          // maxWidth: '1700px',
          width: '100%',
          margin: '0 auto',
          height:'inherit' 
        }}
      >
     
        <Suspense fallback={<Loader />}>
             <div className="outlet-web"><Outlet /></div>
        </Suspense>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        className="footer"
      >
        <Typography variant="body2" className="footerText">
          © {new Date().getFullYear()} DAR Engineering. Powered by DAR ALRIYADH.
        </Typography>
      </Box>

    </Box>
  );
};

export default SpecialistLayoutWeb;