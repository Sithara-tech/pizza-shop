package models

import "gorm.io/gorm"

type Item struct {
	gorm.Model
	Name  string  `json:"name"`
	Type  string  `json:"type"`
	Price float64 `json:"price"`
}
