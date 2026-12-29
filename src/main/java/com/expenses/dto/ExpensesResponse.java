package com.expenses.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExpensesResponse {
    private String ID;
    private LocalDate expenseDate;
    private String category;
    private BigDecimal amount;
    private String paymentType;
    private String remark;
    private String currency;
}