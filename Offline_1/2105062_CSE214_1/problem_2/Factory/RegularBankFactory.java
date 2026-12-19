package Factory;
import Accounts_package.*;
import Savings_package.*;
import Loan_package.*;

public class RegularBankFactory implements BankFactory {
    public SavingAccount createSavingsAccount(double initialBalance) {
        return new RegularSavingAccount(initialBalance);
    }

    public LoanAccount createLoan(double principal) {
        return new RegularLoanAccount(principal);
    }
}