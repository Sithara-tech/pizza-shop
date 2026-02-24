package controllers

import (
	"net/http"
	"pizza-shop/database"
	"pizza-shop/models"

	"github.com/gin-gonic/gin"
)

func CreateInvoice(c *gin.Context) {
    var invoice models.Invoice
    if err := c.ShouldBindJSON(&invoice); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    for i, item := range invoice.Items {
        var dbItem models.Item
        if err := database.DB.First(&dbItem, item.ItemID).Error; err != nil {
            c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid item ID"})
            return
        }
        invoice.Items[i].Subtotal = float64(item.Quantity) * dbItem.Price
        invoice.TotalAmount += invoice.Items[i].Subtotal
    }

    database.DB.Create(&invoice)
    c.JSON(http.StatusOK, invoice)
}

func GetInvoices(c *gin.Context) {
    var invoices []models.Invoice
    database.DB.Preload("Items").Find(&invoices)
    c.JSON(http.StatusOK, invoices)
}
