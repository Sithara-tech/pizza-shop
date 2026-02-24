import React, { useState } from 'react';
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
  Alert,
} from '@mui/material';
import { createItem } from '../api/api'; // Import API function

const ItemManagement = () => {
  const [itemName, setItemName] = useState('');
  const [itemType, setItemType] = useState('');
  const [itemPrice, setItemPrice] = useState('');
  const [items, setItems] = useState([]);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleAddItem = async () => {
    // Validate input
    if (!itemName || !itemType || !itemPrice || parseFloat(itemPrice) <= 0) {
      setErrorMessage('Please fill all fields correctly.');
      return;
    }

    const newItem = {
      name: itemName,
      type: itemType,
      price: parseFloat(itemPrice),
    };

    try {
      const response = await createItem(newItem);
      setItems([...items, response.data]); // Add the new item to the table
      setSuccessMessage('Item added successfully!');
      setItemName('');
      setItemType('');
      setItemPrice('');
      setErrorMessage('');
    } catch (error) {
      setErrorMessage('Failed to add item. Please try again.');
    }
  };

  return (
    <Box sx={{ p: 29, backgroundImage: 'url("https://st4.depositphotos.com/6017634/22721/v/450/depositphotos_227210802-stock-illustration-vector-seamless-pattern-hand-drawn.jpg")' }}>
      <Typography
        align="center"
        variant="h3"
        gutterBottom
        sx={{
          fontFamily: 'Poppins, Roboto, Arial, sans-serif', 
          fontWeight: 600, 
          color: '#333', 
        }}
      >
        Item Management
      </Typography>

      {successMessage && <Alert severity="success" sx={{ mb: 2 }}>{successMessage}</Alert>}
      {errorMessage && <Alert severity="error" sx={{ mb: 2 }}>{errorMessage}</Alert>}

      {/* Form Section */}<br/>
      <Grid container spacing={3} sx={{ p: 2, backgroundColor: '#ECDFCC', borderRadius: 2, boxShadow: 3 }}>
        <Grid item xs={12} sm={4}>
          <TextField
            label="Item Name"
            variant="outlined"
            fullWidth
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            sx={{
              backgroundColor: '#f9f9f9',
              borderRadius: 1,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            label="Item Type"
            variant="outlined"
            fullWidth
            value={itemType}
            onChange={(e) => setItemType(e.target.value)}
            placeholder="e.g., Pizza, Beverage"
            sx={{
              backgroundColor: '#f9f9f9',
              borderRadius: 1,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <TextField
            label="Item Price"
            type="number"
            variant="outlined"
            fullWidth
            value={itemPrice}
            onChange={(e) => setItemPrice(e.target.value)}
            sx={{
              backgroundColor: '#f9f9f9',
              borderRadius: 1,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            onClick={handleAddItem}
            sx={{
              mt: 2,
              p: 1.5,
              fontSize: '1rem',
              fontWeight: 'bold',
              textTransform: 'none',
              backgroundColor: '#DA8359',
              '&:hover': {
                backgroundColor: '#FFAD60',
              },
            }}
          >
            Add Item
          </Button>
        </Grid>
      </Grid>


      {/* Items Table */}
      {items.length > 0 && (
        <TableContainer component={Paper} sx={{ mt: 4, backgroundColor: '#ECDFCC' }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell
                  sx={{
                    fontWeight: 'bold', // Makes the text bold
                    backgroundColor: '#f5f5f5', // Highlight background
                  }}
                >
                  Name
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: '#f5f5f5',
                  }}
                >
                  Type
                </TableCell>
                <TableCell
                  sx={{
                    fontWeight: 'bold',
                    backgroundColor: '#f5f5f5',
                  }}
                >
                  Price
                </TableCell>
              </TableRow>

            </TableHead>
            <TableBody>
              {items.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.name}</TableCell>
                  <TableCell>{item.type}</TableCell>
                  <TableCell>${item.price.toFixed(2)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default ItemManagement;
