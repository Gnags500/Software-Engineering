package Factory;

import Accounts_package.*;

public interface BankFactory {
    SavingAccount createSavingsAccount(double initialBalance);
    LoanAccount createLoan(double principal);
}
