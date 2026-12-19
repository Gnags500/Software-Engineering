

package main_package;
import java.util.Scanner;

import Builder_package.*;
import factory_package.PackageFactory;
import product_package.*;

public class Main {
    public static void main(String[] args) {
        Builder builder = new Product_Builder();
        Director director = new Director();
        Scanner scanner = new Scanner(System.in);

        System.out.println("Select a package:");
        System.out.println("1. Basic (ATMega32 with LCD display)");
        System.out.println("2. Standard (Arduino Mega with LED display)");
        System.out.println("3. Advanced (Raspberry Pi with OLED display)");
        System.out.println("4. Premium (Raspberry Pi with touch screen display)");
        
        int packageChoice = scanner.nextInt();
        String choice;
        try {
            choice = PackageFactory.createPackage(packageChoice);  
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
            return;
        }
        System.out.println("Select internet connection:");
        System.out.println("1. WiFi");
        System.out.println("2. GSM");
        System.out.println("3. Ethernet (only for Raspberry Pi)");
        
        int internetChoice = scanner.nextInt();
        String internet = "";
        
        switch (internetChoice) {
            case 1:
                internet = "wifi";
                break;
            case 2:
                internet = "gsm";
                break;
            case 3:
                if (choice.equals("advanced") || choice.equals("premium")) {
                    internet = "ethernet";
                } else {
                    System.out.println("Invalid choice for the selected package.");
                    return;
                }
                break;
            default:
                System.out.println("Invalid choice.");
                return;
        }

        System.out.println("Select web server framework:");
        System.out.println("1. Django");
        System.out.println("2. NodeJS");
        System.out.println("3. Ruby");
        
        int frameworkChoice = scanner.nextInt();
        String framework = "";
        
        switch (frameworkChoice) {
            case 1:
                framework = "django";
                break;
            case 2:{
                framework = "nodejs";
                //System.out.println("2");
            }
                break;
            case 3:
                framework = "ruby";
                break;
            default:
                System.out.println("Invalid choice.");
                return;
        }

        director.set_framework_internet(framework, internet);
        
        director.construct_Product(builder, choice);
        
        //System.out.println("System Details:");

        Product product= builder.get_Product();

        System.out.println( product.product_details());

       

      
    }
}
