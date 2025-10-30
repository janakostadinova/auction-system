import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import ExitToAppSharpIcon from '@mui/icons-material/ExitToAppSharp';
import { useNavigate, useLocation } from 'react-router-dom';
import {jwtDecode} from 'jwt-decode';
import PaymentService from '../services/PaymentService';

function Navbar() {
  const jwtToken = localStorage.getItem('jwtToken');
  const [userRole, setUserRole] = React.useState(null);
  const [balance, setBalance] = React.useState(null);
  const location = useLocation();

  React.useEffect(() => {
    if (jwtToken) {
      const decodedToken = jwtDecode(jwtToken);
      setUserRole(decodedToken.userRole[0].authority);
      PaymentService.getBalance().then(balance => setBalance(balance.balance)).catch(err => console.error(err));
    }
  }, [jwtToken]);

  const adminPages = [
    { name: 'Home', path: '/' },
    { name: 'Category', path: '/category' },
    { name: 'Buy Product', path: '/product' }
  ];

  const userPages = [
    { name: 'Home', path: '/' },
    { name: 'Buy Product', path: '/product' },
    { name: 'Sell Product', path: '/add/product' },
    { name: 'Add Balance', path: '/payment' },
    { name: 'History', path: '/history' }
  ];

  const guestPages = [
    { name: 'Home', path: '/' },
    { name: 'Buy Product', path: '/product' }
  ];

  const navigate = useNavigate();

  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const handlePageClick = (path) => {
    navigate(path);
    handleCloseNavMenu();
  };

  const logoutUser = () => {
    localStorage.removeItem('jwtToken');
    navigate('/');
  };

  const pagesToDisplay = jwtToken
    ? (userRole === 'ADMIN' ? adminPages : userPages)
    : guestPages;

  const isHomePage = location.pathname === '/';

  return (
    <AppBar position="static" sx={{ backgroundColor: '#111210', boxShadow: isHomePage ? 'none' : undefined }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <ConnectWithoutContactIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component="a"
            href="#"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            BidWise
          </Typography>

          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' },
              }}
            >
              {pagesToDisplay.map((page) => (
                <MenuItem key={page.name} onClick={() => handlePageClick(page.path)}>
                  <Typography textAlign="center">{page.name}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>
          <ConnectWithoutContactIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
          <Typography
            variant="h5"
            noWrap
            component="a"
            href="#"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.3rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            LOGO
          </Typography>
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pagesToDisplay.map((page) => (
              <Button
                key={page.name}
                onClick={() => handlePageClick(page.path)}
                sx={{
                  my: 2,
                  marginRight: '10px',
                  color: 'white',
                  display: 'block',
                  '&:hover': {
                    color: '#ff9800',
                    border: '1px #ff9800',
                    borderRadius: '5px',
                  },
                }}
              >
                {page.name}
              </Button>
            ))}
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            {jwtToken ? (
              <React.Fragment>
                <Tooltip title="Open settings">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar sx={{ backgroundColor: '#ff9800' }} />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '45px' }}
                  id="menu-appbar"
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: 'top',
                    horizontal: 'right',
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuItem>
                    <Typography textAlign="center">Balance: {balance}.00$</Typography>
                  </MenuItem>
                  <MenuItem key="Logout" onClick={logoutUser}>
                    <Typography textAlign="center">Logout</Typography>
                  </MenuItem>
                </Menu>
              </React.Fragment>
            ) : (
              <Tooltip title="Login">
                <IconButton onClick={() => navigate('/login')} sx={{ p: 0 }}>
                  <ExitToAppSharpIcon sx={{ color: 'white' }} />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
