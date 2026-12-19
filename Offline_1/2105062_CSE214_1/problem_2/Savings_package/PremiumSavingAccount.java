package Savings_package;
//import Factory_package.*;

import Accounts_package.SavingAccount;

public class PremiumSavingAccount implements SavingAccount {
  
        private double balance;
        private static final double INTEREST_RATE = 0.035;
    
        public PremiumSavingAccount(double initialBalance) {
            this.balance = initialBalance;
        }
    
        public void deposit(double amount) {
            balance += amount;
        }
    
        public double calculateInterest(int time) {
            return balance * INTEREST_RATE * time;
        }
    
        public double getBalance() {
            return balance;
        }
    }
    

