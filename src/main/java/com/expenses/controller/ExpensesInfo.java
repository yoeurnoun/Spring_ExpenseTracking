package com.expenses.controller;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import com.expenses.common.ApiResponse;
import com.expenses.dto.ExpensesRequest;
import com.expenses.dto.ExpensesResponse;
import com.expenses.service.ExpensesService;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@Controller
public class ExpensesInfo {

    private final ExpensesService expensesService;

    public ExpensesInfo(ExpensesService expensesService) {
        this.expensesService = expensesService;
    }

//    @PostMapping("/api/expensesListInquiry")
//    public HttpEntity<List<ExpensesResponse>> getExpensesList(@RequestBody Map<String, Object> payload){
//
//        List<ExpensesResponse> expenseList = expensesService.findExpensesList();
//        return new ResponseEntity<>(expenseList, HttpStatus.OK);
//    }

    @PostMapping("/api/expensesListInquiry")
    public ResponseEntity<List<ExpensesResponse>> getExpensesList() {

        List<ExpensesResponse> expenseList =
                expensesService.findExpensesList();

        return ResponseEntity.ok(expenseList);
    }

    @PostMapping("/api/registerExpenses")
    public ResponseEntity<?> registerExpense(@RequestBody ExpensesRequest expensesRequest){

        // Call service to process registration
        ExpensesResponse expenseInfo = expensesService.registerNewExpense(expensesRequest);

        // Create the success message
        ApiResponse<ExpensesRequest> finalOutput = new ApiResponse<>(
                "Expense registered successfully!!!",
                HttpStatus.CREATED.value(),
                expensesRequest
        );

        return new ResponseEntity<>(finalOutput, HttpStatus.CREATED);
    }

}
