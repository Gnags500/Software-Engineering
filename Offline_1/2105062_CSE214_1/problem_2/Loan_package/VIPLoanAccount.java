package Loan_package;

import Accounts_package.LoanAccount;

public class VIPLoanAccount implements LoanAccount {
    private double principal;
    private static final double INTEREST_RATE = 0.10;

    public VIPLoanAccount(double principal) {
        this.principal = principal;
    }

    public double calculateInterest(int time) {
        return principal * INTEREST_RATE * time;
    }
}
