import java.util.*;
import food_package.*;

public class KhaidaiBistroMenu {
    private static final List<MenuItem> menuItems = new ArrayList<>();
    private static final Scanner scanner = new Scanner(System.in);

    public static void main(String[] args) {
        initializeMenu();
        int choice;
        do {
            System.out.println("Press 1 to create a combo, 2 to view menu and 0 to exit");
            choice = scanner.nextInt();
            scanner.nextLine(); 
            switch (choice) {
                case 1 -> createCombo();
                case 2 -> viewMenu();
                case 0 -> System.out.println("Exiting...");
                default -> System.out.println("Invalid choice. Try again.");
            }
        } while (choice != 0);
    }

    private static void initializeMenu() {
        menuItems.add(new SingleItem( "Burger",300));
        menuItems.add(new SingleItem( "Fries",100));
        menuItems.add(new SingleItem( "Wedges",150));
        menuItems.add(new SingleItem( "Shawarma",200));
        menuItems.add(new SingleItem( "Drink",25));

        Combo combo1 = new Combo("Combo1", 400);
        combo1.addItem(getItemByName("Burger"));
        combo1.addItem(getItemByName("Fries"));
        combo1.addItem(getItemByName("Drink"));
        menuItems.add(combo1);

        Combo combo2 = new Combo("Combo2", 215);
        combo2.addItem(getItemByName("Shawarma"));
        combo2.addItem(getItemByName("Drink"));
        menuItems.add(combo2);
    }

    private static void createCombo() {
        System.out.print("Enter the name of the combo: ");
        String comboName = scanner.nextLine();
        Combo newCombo = new Combo(comboName);
        String command;

        System.out.println("Available commands:");
        System.out.println("Add [item], Remove [item], Free [item], Discount [percentage], Done");

        while (true) {
            command = scanner.nextLine();
            if (command.equalsIgnoreCase("Done")) {
                menuItems.add(newCombo);
                break;
            }

            String[] parts = command.split(" ", 2);
            String action = parts[0];
            String argument = (parts.length > 1) ? parts[1] : "";

            MenuItem item = getItemByName(argument);

            switch (action) {
                case "Add" -> {
                    if (item != null) {
                        newCombo.addItem(item);
                        //System.out.println(argument + " added to " + comboName);
                    } else {
                        System.out.println("Item not found.");
                    }
                }
                case "Remove" -> {
                    if (item != null) {
                        newCombo.removeItem(item);
                        //System.out.println(argument + " removed from " + comboName);
                    } else {
                        System.out.println("Item not found.");
                    }
                }
                case "Free" -> {
                    if (item != null) {
                        newCombo.setFreeItem(item);
                       // System.out.println(argument + " set as free in " + comboName);
                    } else {
                        System.out.println("Item not found.");
                    }
                }
                case "Discount" -> {
                    try {
                        double discount = Double.parseDouble(argument);
                        newCombo.setDiscount(discount);
                        //System.out.println("Discount set to " + discount + "% for " + comboName);
                    } catch (NumberFormatException e) {
                        System.out.println("Invalid discount value.");
                    }
                }
                case "Done" ->{
                    menuItems.add(newCombo);
                    break;
                }
                default -> System.out.println("Unknown command. Try again.");
            }
        }

        System.out.println(newCombo.getComboDetails());
    }

    private static void viewMenu() {
        System.out.println("Menu:");
        for (MenuItem item : menuItems) {
            if(item instanceof SingleItem)
            System.out.println(item.getName() + " - " + (int) item.getPrice() + " tk");
            else{
                System.out.println(item.getName() + " - " + Math.ceil((double) ((Combo)item).getDiscountedPrice()) + " tk");  
            }
        }
    }

    private static MenuItem getItemByName(String name) {
        for (MenuItem item : menuItems) {
            if (item.getName().startsWith(name)) {
                return item;
            }
        }
        return null;
    }
}