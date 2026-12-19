package Accounts_package;

public interface SavingAccount {
    void deposit(double amount);
    double calculateInterest(int time);
    double getBalance();
}