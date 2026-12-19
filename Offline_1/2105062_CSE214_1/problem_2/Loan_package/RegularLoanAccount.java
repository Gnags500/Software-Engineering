package Loan_package;

import Accounts_package.LoanAccount;

public class RegularLoanAccount implements LoanAccount {
    private double principal;
    private static final double INTEREST_RATE = 0.14;

    public RegularLoanAccount(double principal) {
        this.principal = principal;
    }

    public double calculateInterest(int time) {
        return principal * INTEREST_RATE * time;
    }
}
