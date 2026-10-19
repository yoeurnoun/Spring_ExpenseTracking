package com.expenses.mapper;

import com.expenses.dto.ExpensesRequest;
import com.expenses.dto.ExpensesResponse;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;

@Mapper
public interface ExpensesMapper {
    List<ExpensesResponse> findExpensesList();

    void registerNewExpense(ExpensesRequest expensesRequest);
}
