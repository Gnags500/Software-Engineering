package Main_package;
import java.util.Scanner;
import Accounts_package.*;
import Factory.*;
import Savings_package.*;
import Loan_package.*;

public class BankSystemApplication {

    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.println("Select customer type:");
        System.out.println("1. Regular");
        System.out.println("2. Premium");
        System.out.println("3. VIP");
        int customerChoice = scanner.nextInt();

        try {
            BankFactory bankFactory = BankFactoryProducer.getFactory(customerChoice);

            System.out.println("Enter the amount to deposit in the savings account:");
            double savingsAmount = scanner.nextDouble();

            System.out.println("Enter the loan amount:");
            double loanAmount = scanner.nextDouble();

            SavingAccount savingsAccount = bankFactory.createSavingsAccount(savingsAmount);
            LoanAccount loan = bankFactory.createLoan(loanAmount);
            System.out.println("Enter the time period (in years) to calculate interest:");
            int period = scanner.nextInt();

            double savingsInterest = savingsAccount.calculateInterest(period);
            double loanInterest = loan.calculateInterest(period);

            System.out.println("Savings Account Balance: " + savingsAmount);
            System.out.println("Interest on Savings Account for " + period + " years: " + savingsInterest);

            System.out.println("Loan Amount: " + loanAmount);
            System.out.println("Interest on Loan for " + period + " years: " + loanInterest);

        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
