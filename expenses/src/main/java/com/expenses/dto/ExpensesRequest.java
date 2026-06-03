package com.expenses.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class ExpensesRequest {
    @NotNull
    private LocalDate expenseDate;

    @NotBlank
    private String category;

    private String description;

    @NotNull
    private BigDecimal amount;

    private String paymentMethod;
}
