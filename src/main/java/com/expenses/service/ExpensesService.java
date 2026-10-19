package com.expenses.service;

import com.expenses.dto.ExpensesRequest;
import com.expenses.dto.ExpensesResponse;

import java.util.List;

public interface ExpensesService {
    List<ExpensesResponse> findExpensesList();

    ExpensesRequest registerNewExpense(ExpensesRequest expensesRequest);
}
