// import java.util.ArrayList;
// import java.util.List;
 import java.util.Scanner;

// Step 1: Define the base Purchase component interface 

interface Purchase { 
        double calculatePrice(); 
} 


public class Main {
    public static void main(String[] args) {
        double basePrice = 12000; // Initial price of the product
        Scanner scanner=new Scanner(System.in);

        // Create a base purchase
        Purchase purchase = new OriginalPurchase(basePrice);

        // Apply discounts conditionally
        //System.out.println("Premium custormer??");

        
        Purchase discountedPurchase = new HighDiscount(new Seasonal(new Loyalty(purchase)));

        // Calculate final price after all applicable discounts

        double finalPrice = discountedPurchase.calculatePrice();
        System.out.println("Final price after all discounts: " + finalPrice);
        scanner.close();
    }
}

