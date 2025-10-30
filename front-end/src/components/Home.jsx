import React from 'react';
import { Box, Typography, Container, Grid, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate = useNavigate();

    const handleGetStarted = () => {
      navigate('/register');
    };

    const handleExploreAuctions = () => {
        navigate('/product');
    };

    return (
        <Box>
            <Box
                sx={{
                    backgroundImage: 'url(https://novu.co/static/794508930aec7dd4a914c6231ea6bbf8/9585e/building-a-real-time.jpg)',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: '100vh',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    color: '#fff',
                    position: 'relative',
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                    }}
                />
                <Container sx={{ textAlign: 'center', zIndex: 2, padding: '20px' }}>
                    <Typography variant="h2" sx={{ fontSize: { xs: '2rem', sm: '3rem' }, fontWeight: 'bold' }}>
                        Welcome to the Future of Online Auctions
                    </Typography>
                    <Typography variant="h6" sx={{ fontSize: { xs: '1rem', sm: '1.5rem' }, margin: '20px 0' }}>
                        Discover, Bid, and Win Unique Items from Anywhere in the World
                    </Typography>
                    <Button
                        variant="contained"
                        sx={{
                            backgroundColor: '#ff9800',
                            color: '#fff',
                            marginTop: '20px',
                            '&:hover': {
                                backgroundColor: '#e68900',
                            },
                        }}
                        onClick={handleExploreAuctions}
                    >
                        Explore Auctions
                    </Button>
                </Container>
            </Box>

            <Container sx={{ py: 6 }}>
                <Typography variant="h4" textAlign="center" mb={4}>
                    Why Choose Our Auction Platform?
                </Typography>
                <Grid container spacing={4}>
                    {[
                        { title: 'Global Reach', description: 'Connect with buyers and sellers from around the globe. Our platform caters to users from every country, ensuring a diverse and exciting auction experience.' },
                        { title: 'Real-Time Bidding', description: 'Engage in live auctions with real-time bidding and updates. Stay ahead of the competition with up-to-the-second data.' },
                        { title: 'Personalized Recommendations', description: 'Our AI-powered recommendation system offers personalized item suggestions tailored to your preferences.' },
                        { title: 'Low Fees', description: 'We believe in transparent pricing with some of the lowest fees in the industry, giving you more value for your money.' },
                        { title: 'Secure Transactions', description: 'Our platform guarantees secure payments and transactions, providing peace of mind for both buyers and sellers.' },
                        { title: 'Easy Integration', description: 'Integrated with global delivery platforms, making shipping seamless and efficient.' },
                    ].map((feature, index) => (
                        <Grid item xs={12} sm={6} md={4} key={index}>
                            <Box sx={{ textAlign: 'center', padding: '20px' }}>
                                <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                                    {feature.title}
                                </Typography>
                                <Typography variant="body1">
                                    {feature.description}
                                </Typography>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            </Container>

            <Box sx={{ py: 6, textAlign: 'center', backgroundColor: '#111210' }}>
                <Typography variant="h4" mb={2} color={"white"}>
                    Start Your Auction Journey Today!
                </Typography>
                <Typography variant="body1" mb={4} color={"white"}>
                    Whether you're a seasoned bidder or a first-time seller, our platform is designed to make your auction experience smooth and enjoyable.
                </Typography>
                <Button 
                    variant="contained" 
                    size="large" 
                    sx={{
                        backgroundColor: '#ff9800',
                        color: '#fff',
                        marginTop: '20px',
                        '&:hover': {
                            backgroundColor: '#e68900',
                        },
                    }}  
                    onClick={handleGetStarted}
                >
                    Get Started
                </Button>
            </Box>
        </Box>
    );
};

export default Home;
