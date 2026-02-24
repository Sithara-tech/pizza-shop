package main

import (
    "github.com/gin-contrib/cors"
    "github.com/gin-gonic/gin"
    "pizza-shop/controllers"
    "pizza-shop/database"
    "pizza-shop/models"
)

func main() {
    // Connect to the database
    database.Connect()
    database.DB.AutoMigrate(&models.Item{}, &models.Invoice{}, &models.InvoiceItem{})

    // Initialize the Gin router
    router := gin.Default()

    // Add CORS middleware
    router.Use(cors.New(cors.Config{
        AllowOrigins:     []string{"http://localhost:3000"}, // Allow requests from the React app
        AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
        AllowHeaders:     []string{"Origin", "Content-Type", "Accept"},
        AllowCredentials: true,
    }))

    // Define API routes
    router.GET("/items", controllers.GetItems)
    router.POST("/items", controllers.CreateItem)
    router.POST("/invoices", controllers.CreateInvoice)
    router.GET("/invoices", controllers.GetInvoices)

    // Start the server on port 8080
    router.Run(":8080")
}
