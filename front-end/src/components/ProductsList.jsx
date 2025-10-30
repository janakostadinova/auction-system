import React, { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography, Pagination, Paper, Divider, TextField, Button, Box } from '@mui/material';
import BidService from '../services/BidService';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { connect, disconnect } from '../services/WebSocketClient';

const byteArrayToBase64 = (byteArray) => {
  const base64String = btoa(
    new Uint8Array(byteArray).reduce((data, byte) => data + String.fromCharCode(byte), '')
  );
  return `data:image/jpeg;base64,${base64String}`;
};

const arrayToDate = (timeArray) => {
  return new Date(Date.UTC(
    timeArray[0],
    timeArray[1] - 1,
    timeArray[2],
    timeArray[3] - 2,
    timeArray[4],
    timeArray[5]
  ));
};

const Timer = ({ timeOfStart }) => {
  const [timeLeft, setTimeLeft] = useState(0);

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const startTime = arrayToDate(timeOfStart).getTime();
      const elapsedTime = Math.floor((now - startTime) / 1000);
      const countdownTime = 60 - elapsedTime;

      setTimeLeft(countdownTime > 0 ? countdownTime : 0);
    };

    calculateTimeLeft();

    const intervalId = setInterval(() => {
      calculateTimeLeft();
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeOfStart]);

  return (
    <Typography variant="body2" color={timeLeft > 0 ? 'error' : 'green'} align="center">
      {timeLeft > 0 ? `Time left: ${timeLeft}s` : 'Bidding ended'}
    </Typography>
  );
};

const ProductsList = ({ products = [], onPageChange, totalPages, currentPage }) => {
  const [bidValues, setBidValues] = useState({});
  const [productsState, setProductsState] = useState(products);

  useEffect(() => {
    setProductsState(products);
  }, [products]);

  useEffect(() => {
    const handleMessage = (parsedMessage) => {
      const { productId, price } = parsedMessage;

      setProductsState((prevProducts) =>
        prevProducts.map((product) =>
          product.id === productId ? { ...product, price } : product
        )
      );
    };

    connect(handleMessage);

    return () => {
      disconnect();
    };
  }, []);

  const handleBidChange = (event, productId) => {
    setBidValues({
      ...bidValues,
      [productId]: event.target.value,
    });
  };

  const handleBidSubmit = async (productId) => {
    try {
      const bidValue = bidValues[productId];
      const data = await BidService.sendBid(productId, bidValue);

      if (data === 'Your bid has been registered!') {
        toast.success(data, {
          position: 'bottom-right',
          autoClose: 5000,
        });
      } else {
        toast.error(data, {
          position: 'bottom-right',
          autoClose: 5000,
        });
      }
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Invalid bid';

      toast.error(errorMessage, {
        position: 'bottom-right',
        autoClose: 5000,
      });
    }

    setBidValues({ ...bidValues, [productId]: '' });
  };

  return (
    <Paper
      sx={{
        marginTop: 2,
        maxHeight: '95%',
        height: '100vh',
        backgroundColor: '#f9f9f9',
        borderRadius: 8,
        boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
      }}
    >
      <div style={{ flexGrow: 1, padding: 16 }}>
        {productsState.length === 0 ? (
          <Typography variant="h6" align="center" color="textSecondary">
            No products available
          </Typography>
        ) : (
          <>
            <Grid container spacing={2}>
              {productsState.map((product) => (
                <Grid item xs={12} sm={6} md={4} key={product.id}>
                  <Card sx={{ borderRadius: '12px', boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)' }}>
                    {product.image && (
                      <img
                        alt={product.name}
                        height="280"
                        style={{ width: '100%', objectFit: 'cover', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}
                        src={`data:image/jpeg;base64,${product.image}`}
                      />
                    )}
                    <CardContent sx={{ padding: '16px' }}>
                      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                        {product.name}
                      </Typography>
                      <Typography variant="body2" color="textSecondary" paragraph>
                        {product.description}
                      </Typography>

                      <Divider sx={{ marginY: 1 }} />

                      <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                        Price: <span style={{ color: '#4caf50' }}>${product.price}</span>
                      </Typography>

                      <Typography variant="body2" sx={{ color: '#757575', marginTop: 1 }}>
                        Category: {product.categoryName}
                      </Typography>

                      <Typography variant="body2" sx={{ color: '#757575', marginTop: 1 }}>
                        Owner: {product.userOwner}
                      </Typography>

                      <Divider sx={{ marginY: 1 }} />

                      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: 2 }}>
                        <Timer timeOfStart={product.timeOfStart} />

                        <Box sx={{ display: 'flex', alignItems: 'center', marginTop: 2 }}>
                          <TextField
                            label="Your Bid"
                            type="number"
                            variant="outlined"
                            size="small"
                            value={bidValues[product.id] || ''}
                            onChange={(event) => handleBidChange(event, product.id)}
                            sx={{ marginRight: 1, maxWidth: 100 }}
                          />
                          <Button
                            variant="contained"
                            color="primary"
                            onClick={() => handleBidSubmit(product.id)}
                          >
                            Place Bid
                          </Button>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: 70, marginBottom: 15 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(event, page) => onPageChange(page)}
              />
            </div>
          </>
        )}
      </div>
    </Paper>
  );
};

export default ProductsList;
