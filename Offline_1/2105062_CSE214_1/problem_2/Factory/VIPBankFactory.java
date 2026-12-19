package Factory;
import Accounts_package.*;
import Savings_package.*;
import Loan_package.*;

public class VIPBankFactory implements BankFactory {
    public SavingAccount createSavingsAccount(double initialBalance) {
        return new VIPSavingAccount(initialBalance);
    }

    public LoanAccount createLoan(double principal) {
        return new VIPLoanAccount(principal);
    }
}