import React, { useState } from 'react';
import PaymentService from '../services/PaymentService';
import { TextField, Button, Grid, Box, Typography, Container, Card, CardContent, IconButton, InputAdornment, SvgIcon } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const VisaIcon = (props) => (
    <SvgIcon {...props} viewBox="0 0 24 24">
        <path d="M0 0h24v24H0z" fill="none" />
        <path d="M20.36 7.14C19.78 5.43 18.54 4.12 17.18 3.47c-.81-.3-1.72-.48-2.66-.54-1.6-.1-3.25.39-4.38 1.33L9.5 5.58l-1.36-.4v2.52l1.36.37 2.12-2.36 2.33.82c.95.31 1.85.8 2.54 1.47.68.66 1.17 1.53 1.49 2.42.38.94.56 1.98.55 3.01v.19c-.01 1.06-.24 2.14-.67 3.13-.55 1.22-1.44 2.2-2.53 2.83-1.09.62-2.32.95-3.55.95-1.1 0-2.17-.26-3.14-.76l-.1-.06-2.53.67v2.51l3.25.87c2.43.65 4.9.38 7.01-1.03 2.14-1.43 3.57-3.63 3.92-6.21.23-1.25.28-2.51.14-3.77z" />
    </SvgIcon>
);

const MastercardIcon = (props) => (
    <SvgIcon {...props} viewBox="0 0 24 24">
        <path d="M0 0h24v24H0z" fill="none" />
        <path d="M17.85 10.15a4.75 4.75 0 1 0 0 6.7 4.75 4.75 0 0 0 0-6.7zM6.5 15.9a4.75 4.75 0 1 0 0-6.7 4.75 4.75 0 0 0 0 6.7z" />
        <path d="M14.55 12.7a4.75 4.75 0 0 0 0-1.4 4.75 4.75 0 0 0-1.39-2.6c-1.1-1.1-2.64-1.7-4.3-1.7-2.6 0-4.75 2.1-4.75 4.7s2.15 4.7 4.75 4.7c1.66 0 3.2-.6 4.3-1.7a4.75 4.75 0 0 0 1.39-2.6z" />
    </SvgIcon>
);

function Payment() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        cardName: '',
        cardNumber: '',
        cvv: '',
        expDate: '',
        amount: ''
    });

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        await PaymentService.payment(formData.amount);
        navigate('/');
    };

    return (
        <Container component="main" maxWidth="xs">
            <Box
                sx={{
                    marginTop: 8,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                }}
            >
                <Card sx={{ minWidth: 275, padding: 3, borderRadius: 2, boxShadow: 3 }}>
                    <CardContent>
                        <Typography component="h1" variant="h5" gutterBottom align="center">
                            Payment Information
                        </Typography>
                        <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 3 }}>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <TextField
                                        required
                                        fullWidth
                                        id="cardName"
                                        label="Cardholder's Name"
                                        name="cardName"
                                        autoComplete="cc-name"
                                        value={formData.cardName}
                                        onChange={handleChange}
                                        sx={{ mb: 2 }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        required
                                        fullWidth
                                        id="cardNumber"
                                        label="Card Number"
                                        name="cardNumber"
                                        autoComplete="cc-number"
                                        inputProps={{ maxLength: 16 }}
                                        value={formData.cardNumber}
                                        onChange={handleChange}
                                        sx={{ mb: 2 }}
                                        InputProps={{
                                            startAdornment: (
                                                <InputAdornment position="start">
                                                    <IconButton aria-label="Visa" edge="start">
                                                        <VisaIcon />
                                                    </IconButton>
                                                    <IconButton aria-label="Mastercard" edge="start" sx={{ ml: 1 }}>
                                                        <MastercardIcon />
                                                    </IconButton>
                                                </InputAdornment>
                                            ),
                                        }}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        fullWidth
                                        id="expDate"
                                        label="Expiration Date (MM/YY)"
                                        name="expDate"
                                        autoComplete="cc-exp"
                                        inputProps={{ maxLength: 5 }}
                                        value={formData.expDate}
                                        onChange={handleChange}
                                        sx={{ mb: 2 }}
                                    />
                                </Grid>
                                <Grid item xs={6}>
                                    <TextField
                                        required
                                        fullWidth
                                        id="cvv"
                                        label="CVV"
                                        name="cvv"
                                        autoComplete="cc-csc"
                                        inputProps={{ maxLength: 3 }}
                                        value={formData.cvv}
                                        onChange={handleChange}
                                        sx={{ mb: 2 }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        required
                                        fullWidth
                                        id="amount"
                                        label="Amount"
                                        name="amount"
                                        type="number"
                                        inputProps={{ min: 0.01, step: 0.01 }}
                                        value={formData.amount}
                                        onChange={handleChange}
                                        sx={{ mb: 2 }}
                                    />
                                </Grid>
                            </Grid>
                            <Button
                                type="submit"
                                fullWidth
                                variant="contained"
                                color="primary"
                                sx={{ mt: 3, mb: 2 }}
                            >
                                Submit Payment
                            </Button>
                        </Box>
                    </CardContent>
                </Card>
            </Box>
        </Container>
    );
}

export default Payment;
