package com.expenses.serviceImpl;

import com.expenses.dto.ExpensesRequest;
import com.expenses.dto.ExpensesResponse;
import com.expenses.mapper.ExpensesMapper;
import org.springframework.stereotype.Service;
import com.expenses.service.ExpensesService;

import java.util.List;

@Service
public class ExpensesServiceImpl implements ExpensesService{

    private final ExpensesMapper expensesMapper;

    public ExpensesServiceImpl(ExpensesMapper expensesMapper) {
        this.expensesMapper = expensesMapper;
    }

    @Override
    public List<ExpensesResponse> findExpensesList(){
        return expensesMapper.findExpensesList();
    }

    @Override
    public ExpensesResponse registerNewExpense(ExpensesRequest expensesRequest) {
        // Logic to save the DTO to PostgreSQL database
        expensesMapper.registerNewExpense(expensesRequest);

        return null;
    }

}
