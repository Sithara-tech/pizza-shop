package models

import "gorm.io/gorm"

type Invoice struct {
	gorm.Model
	CustomerName string `json:"customerName"`
	TotalAmount  float64 `json:"totalAmount"`
	Items        []InvoiceItem `json:"items" gorm:"foreignKey:InvoiceID"`
}

type InvoiceItem struct {
	gorm.Model
	InvoiceID uint    `json:"invoiceId"`
	ItemID    uint    `json:"itemId"`
	Quantity  int     `json:"quantity"`
	Subtotal  float64 `json:"subtotal"`
}
