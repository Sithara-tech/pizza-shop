import React, { useState, useEffect } from 'react';
import {
    TextField,
    Button,
    Typography,
    Box,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    MenuItem,
    Dialog,
    DialogContent,
    DialogTitle,
    Alert,
    Snackbar,
    IconButton,
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import RemoveCircleIcon from '@mui/icons-material/RemoveCircle';
import { fetchItems, createInvoice } from '../api/api';

const InvoiceManagement = () => {
    const [customerName, setCustomerName] = useState('');
    const [selectedItems, setSelectedItems] = useState([{ itemId: '', quantity: 1 }]);
    const [items, setItems] = useState([]);
    const [totalAmount, setTotalAmount] = useState(0);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [openPreview, setOpenPreview] = useState(false);
    const [snackbarOpen, setSnackbarOpen] = useState(false);

    useEffect(() => {
        fetchItems().then((res) => setItems(res.data));
    }, []);

    const calculateTotal = () => {
        let total = 0;
        selectedItems.forEach((selectedItem) => {
            const item = items.find((i) => i.ID === selectedItem.itemId);
            if (item) {
                total += item.price * selectedItem.quantity;
            }
        });
        setTotalAmount(total);
    };

    const handleAddItemRow = () => {
        setSelectedItems([...selectedItems, { itemId: '', quantity: 1 }]);
    };

    const handleRemoveItemRow = (index) => {
        const updatedItems = [...selectedItems];
        updatedItems.splice(index, 1);
        setSelectedItems(updatedItems);
        calculateTotal();
    };

    const handleCreateInvoice = async () => {
        if (!customerName || selectedItems.length === 0) {
            setErrorMessage('Please fill in all fields.');
            setSnackbarOpen(true);
            return;
        }

        const invoiceData = {
            customerName,
            items: selectedItems.map((item) => ({
                itemId: item.itemId,
                quantity: item.quantity,
            })),
        };

        try {
            await createInvoice(invoiceData);
            setSuccessMessage('Invoice created successfully!');
            setSnackbarOpen(true);
            setCustomerName('');
            setSelectedItems([{ itemId: '', quantity: 1 }]);
            setTotalAmount(0);
        } catch (error) {
            setErrorMessage('Failed to create invoice. Please try again.');
            setSnackbarOpen(true);
        }
    };

    return (
        <Box sx={{ backgroundImage: 'url("https://media.istockphoto.com/id/165742574/vector/pizza-background.jpg?s=612x612&w=0&k=20&c=G6Fd1UDcHF4Q1kLoju6E_V8JtZfWxWd6hnDZZmKCv9A=")' }}>
            <Box sx={{ p: 19, maxWidth: '800px', backgroundColor: '#FFB26F', margin: 'auto' }}>
            <Typography
                align="center"
                variant="h3"
                gutterBottom
                sx={{ fontWeight: 600, mb: 4 }}
            >
                Pizza Shop Invoice
            </Typography>

            <TextField
                label="Customer Name"
                variant="outlined"
                fullWidth
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                sx={{ mb: 4 }}
            />

            <TableContainer component={Paper} sx={{ mb: 4, backgroundColor: '#ECDFCC' }}>
                <Table>
                    <TableHead>
                            <TableRow>
                                <TableCell><b>Item</b></TableCell>
                                <TableCell><b>Quantity</b></TableCell>
                                <TableCell><b>Subtotal</b></TableCell>
                                <TableCell><b>Action</b></TableCell>
                            </TableRow>

                    </TableHead>
                    <TableBody>
                        {selectedItems.map((selectedItem, index) => {
                            const item = items.find((i) => i.ID === selectedItem.itemId);
                            return (
                                <TableRow key={index}>
                                    <TableCell>
                                        <TextField
                                            select
                                            value={selectedItem.itemId}
                                            onChange={(e) => {
                                                const updatedItems = [...selectedItems];
                                                updatedItems[index].itemId = e.target.value;
                                                setSelectedItems(updatedItems);
                                                calculateTotal();
                                            }}
                                            fullWidth
                                        >
                                            <MenuItem value="" sx={{ backgroundImage: 'url("https://www.shutterstock.com/image-vector/seamless-restaurant-menu-italian-pizza-260nw-2475290323.jpg")' }}><b>Select Item</b></MenuItem>
                                            {items.map((item) => (
                                                <MenuItem key={item.ID} value={item.ID} sx={{ backgroundImage: 'url("https://www.shutterstock.com/image-vector/seamless-restaurant-menu-italian-pizza-260nw-2475290323.jpg")' }}>
                                                    {item.name}
                                                </MenuItem>
                                            ))}
                                        </TextField>
                                    </TableCell>
                                    <TableCell>
                                        <TextField
                                            type="number"
                                            value={selectedItem.quantity}
                                            onChange={(e) => {
                                                const updatedItems = [...selectedItems];
                                                updatedItems[index].quantity =
                                                    parseInt(e.target.value) || 1;
                                                setSelectedItems(updatedItems);
                                                calculateTotal();
                                            }}
                                            fullWidth
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {item ? `Rs.${(item.price * selectedItem.quantity).toFixed(2)}` : 'Rs.0.00'}
                                    </TableCell>
                                    <TableCell>
                                        <IconButton
                                            color="error"
                                            onClick={() => handleRemoveItemRow(index)}
                                        >
                                            <RemoveCircleIcon />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Button
                variant="contained"
                onClick={handleAddItemRow}
                startIcon={<AddCircleIcon />}
                sx={{ mb: 4, backgroundColor: '#DA8359' }}
            >
                Add Item
            </Button>

            <Typography variant="h6" gutterBottom>
                Total: Rs.{totalAmount.toFixed(2)}
            </Typography>

            <Button
                variant="contained"
                color="primary"
                fullWidth
                onClick={handleCreateInvoice}
                sx={{ mt: 4, backgroundColor: '#DA8359' }}
            >
                Create Invoice
            </Button>

            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={() => setSnackbarOpen(false)}
                message={successMessage || errorMessage}
            />
            </Box></Box>
    );
};

export default InvoiceManagement;
