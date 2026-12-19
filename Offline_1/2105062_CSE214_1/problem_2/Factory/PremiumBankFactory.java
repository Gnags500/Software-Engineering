package Factory;

import Accounts_package.*;
import Savings_package.*;
import Loan_package.*;

public class PremiumBankFactory implements BankFactory {
    public SavingAccount createSavingsAccount(double initialBalance) {
        return new PremiumSavingAccount(initialBalance);
    }

    public LoanAccount createLoan(double principal) {
        return new PremiumLoanAccount(principal);
    }
}