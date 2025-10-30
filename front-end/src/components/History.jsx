import React, { useEffect, useState } from 'react';
import HistoryService from '../services/HistoryService';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Pagination, Typography, Box, Container } from '@mui/material';

const History = () => {
    const [auctions, setAuctions] = useState([]);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [rowsPerPage] = useState(9);

    useEffect(() => {
        const fetchAuctions = async () => {
            try {
                const data = await HistoryService.getUserAuctions();
                setAuctions(data);
            } catch (err) {
                setError(err.message || 'Failed to load auction history');
            }
        };
        
        fetchAuctions();
    }, []);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const paginatedAuctions = auctions.slice((page - 1) * rowsPerPage, page * rowsPerPage);

    return (
        <Container sx={{ padding: 3, backgroundColor: '#f9f9f9', borderRadius: 2, boxShadow: 2, marginTop: 2, overflowX: 'auto' }}>
            {error ? (
                <Typography variant="body1" sx={{ color: 'error.main', marginBottom: 2 }}>
                    {error}
                </Typography>
            ) : (
                <>
                    <TableContainer component={Paper} sx={{ marginBottom: 3 }}>
                        <Table>
                            <TableHead>
                                <TableRow sx={{ backgroundColor: 'primary.main', color: 'common.white' }}>
                                    <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Product Name</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Initial Price</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Final Price</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Is Seller</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', fontSize: 14 }}>Date of Auction</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {paginatedAuctions.map((auction, index) => (
                                    <TableRow key={index}>
                                        <TableCell>{auction.productName}</TableCell>
                                        <TableCell>${auction.initialPrice}</TableCell>
                                        <TableCell>${auction.finalPrice}</TableCell>
                                        <TableCell>{auction.userSeller ? 'Yes' : 'No'}</TableCell>
                                        <TableCell>{new Date(auction.dateOfAuction).toLocaleDateString()}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                    
                    <Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 2 }}>
                        <Pagination 
                            count={Math.ceil(auctions.length / rowsPerPage)} 
                            page={page} 
                            onChange={handleChangePage} 
                            color="primary"
                            sx={{ '& .MuiPaginationItem-root': { borderRadius: 1 } }}
                        />
                    </Box>
                </>
            )}
        </Container>
    );
};

export default History;
