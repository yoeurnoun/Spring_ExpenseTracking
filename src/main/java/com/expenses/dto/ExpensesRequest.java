package com.expenses.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class ExpensesRequest {
    private String ID;
    @NotBlank
    private int category;
    @NotNull
    private BigDecimal amount;
    private int paymentType;
    private String remark;
    private String currency;

}
