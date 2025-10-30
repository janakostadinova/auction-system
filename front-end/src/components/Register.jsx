import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Link,
  styled
} from '@mui/material';
import ConnectWithoutContactIcon from '@mui/icons-material/ConnectWithoutContact';
import { useNavigate } from 'react-router-dom';
import RegisterService from '../services/RegisterService';
import { toast } from 'react-toastify';

const StyledCard = styled(Card)(({ theme }) => ({
  display: 'flex',
  height: '100%',
  width: '100%',
  borderRadius: '16px',
  boxShadow: theme.shadows[5],
  overflow: 'hidden',
  backgroundColor: '#ffffff',
}));

const StyledCardContent = styled(CardContent)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(4),
  textAlign: 'center',
}));

const ImageSection = styled('div')({
  width: '100%',
  height: '80%',
  backgroundImage: 'url(https://img.freepik.com/free-vector/auction-house-abstract-concept-vector-illustration-residential-commercial-property-auction-buy-sell-assets-online-exclusive-bid-consecutive-biddings-business-auctions-abstract-metaphor_335657-1956.jpg?size=626&ext=jpg&ga=GA1.1.1132967248.1726255940&semt=ais_hybrid)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  marginTop: 25,
});

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await RegisterService.register(
        formData.firstName,
        formData.lastName,
        formData.username,
        formData.password,
        'USER'
      );
      navigate('/login');
      toast.success('Registration successful');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Registration failed';
      setError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <Container component="main" maxWidth="md" sx={{ my: 5 }}>
      <Grid container spacing={0}>
        <Grid item md={6}>
          <StyledCard>
            <ImageSection />
          </StyledCard>
        </Grid>
        <Grid item md={6}>
          <StyledCard>
            <StyledCardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 3 }}>
                <ConnectWithoutContactIcon sx={{ fontSize: 50, color: '#ff6219' }} />
                <Typography variant="h4" component="span" sx={{ ml: 2, fontWeight: 'bold' }}>
                  BidWise
                </Typography>
              </Box>
              <Typography variant="h5" sx={{ letterSpacing: 1, mb: 4 }}>
                Create an account
              </Typography>
              {error && (
                <Typography variant="body2" color="error" sx={{ mb: 2 }}>
                  {error}
                </Typography>
              )}
              <form onSubmit={handleSubmit}>
                <TextField
                  variant="outlined"
                  fullWidth
                  label="First Name"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  margin="normal"
                  size="medium"
                  InputProps={{ style: { borderRadius: 8 } }}
                  InputLabelProps={{ style: { color: '#ff6219' } }}
                  sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: '#ff6219',
                      },
                      '&:hover fieldset': {
                        borderColor: '#e55d17',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#e55d17',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#ff6219',
                    },
                  }}
                />
                <TextField
                  variant="outlined"
                  fullWidth
                  label="Last Name"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  margin="normal"
                  size="medium"
                  InputProps={{ style: { borderRadius: 8 } }}
                  InputLabelProps={{ style: { color: '#ff6219' } }}
                  sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: '#ff6219',
                      },
                      '&:hover fieldset': {
                        borderColor: '#e55d17',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#e55d17',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#ff6219',
                    },
                  }}
                />
                <TextField
                  variant="outlined"
                  fullWidth
                  label="Username"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  margin="normal"
                  size="medium"
                  InputProps={{ style: { borderRadius: 8 } }}
                  InputLabelProps={{ style: { color: '#ff6219' } }}
                  sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: '#ff6219',
                      },
                      '&:hover fieldset': {
                        borderColor: '#e55d17',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#e55d17',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#ff6219',
                    },
                  }}
                />
                <TextField
                  variant="outlined"
                  fullWidth
                  label="Password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  margin="normal"
                  size="medium"
                  InputProps={{ style: { borderRadius: 8 } }}
                  InputLabelProps={{ style: { color: '#ff6219' } }}
                  sx={{
                    mb: 2,
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': {
                        borderColor: '#ff6219',
                      },
                      '&:hover fieldset': {
                        borderColor: '#e55d17',
                      },
                      '&.Mui-focused fieldset': {
                        borderColor: '#e55d17',
                      },
                    },
                    '& .MuiInputLabel-root': {
                      color: '#ff6219',
                    },
                  }}
                />
                <Button
                  variant="contained"
                  type="submit"
                  margin="normal"
                  size="medium"
                  fullWidth
                  sx={{
                    borderRadius: 8,
                    mt: 2,
                    mb: 2,
                    backgroundColor: '#ff6219',
                    color: 'white',
                    '&:hover': { backgroundColor: '#e55d17' },
                  }}
                >
                  Register
                </Button>
              </form>
              <Typography variant="body2">
                Already have an account?{' '}
                <Link href="/login" color="primary">
                  Login here
                </Link>
              </Typography>
              <Typography variant="body2" color="textSecondary" sx={{ mt: 2 }}>
                <Link href="#" color="textSecondary">
                  Terms of use
                </Link>{' '}
                &bull;{' '}
                <Link href="#" color="textSecondary">
                  Privacy policy
                </Link>
              </Typography>
            </StyledCardContent>
          </StyledCard>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Register;
