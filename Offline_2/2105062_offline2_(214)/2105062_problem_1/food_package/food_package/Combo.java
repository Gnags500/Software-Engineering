package food_package;

import java.util.ArrayList;
import java.util.List;

public class Combo implements MenuItem {  
    private String name;
    private List<MenuItem> items = new ArrayList<>();
    //private boolean isPredefined = false;
    private Double predefinedPrice = null;
    private boolean free=false;
    private double discount=0;

    public Combo(String name) {
        this.name = name;
    }

    public Combo(String name, double predefinedPrice) {
        this.name = name;
        this.predefinedPrice = predefinedPrice;
        //this.isPredefined = true;
    }

    public Combo(String name, double predefinedPrice, List<MenuItem> initialItems) {
        this.name = name;
        this.predefinedPrice = predefinedPrice;
        //this.isPredefined = true;
        this.items.addAll(initialItems); 
    }

    public void addItem(MenuItem item) {
        items.add(item);
    }

    public void removeItem(MenuItem item) {
        items.remove(item);
    }

    

    
    public List<MenuItem> getItems() {
        return items;
    }

    public void setDiscount(double discount) {
        this.discount = discount;
    }

    @Override
    public boolean isFree() {
        return free;
    }

    public void setFree() {
        // for (MenuItem item : items) {
        //     if (item instanceof SingleItem) {
        //         ((SingleItem) item).setFree();
        //     } else if (item instanceof Combo) {
        //         ((Combo) item).setFree();
        //     }
        // }
        predefinedPrice=0.0;
        this.free=true;
    }

    public double getPrice() {
        if (predefinedPrice != null) {
            return predefinedPrice;
        }

        if(isFree())
        {
            return 0;
        }
    
        double totalPrice = 0;
        for (MenuItem item : items) {
            if(item instanceof SingleItem)
            totalPrice += item.getPrice();
            else if(item instanceof Combo)
            totalPrice +=((Combo)item).getDiscountedPrice();
        }
        return totalPrice;
    }

    public double getDiscountedPrice() {
        double totalPrice = getPrice();
        return totalPrice * (1 - discount / 100.0);
    }

    @Override
    public String getName() {
        StringBuilder description = new StringBuilder(name + "(");
        for (MenuItem item : items) {
            description.append(item.getName()).append("+");
        }
        description.append(")");
        return description.toString();
    }

    public void setFreeItem(MenuItem item) {
        item.setFree();
        addItem(item);
        
    }

    public String getComboDetails() {
        StringBuilder details = new StringBuilder("Your combo:\n" + name + "\n");
        for (MenuItem item : items) {
            details.append("  - ").append(item.getName()).append("\n");
        }
        double total = getPrice();
        double discountedTotal = getDiscountedPrice();
        details.append("Total - ").append((int) total).append(" tk\n");
        if (discount > 0) {
            details.append("Discount - ").append((int) discount).append("%\n");
            details.append("Discounted total - ").append((int) discountedTotal).append(" tk\n");
        } else {
            details.append("Total - ").append((int) discountedTotal).append(" tk\n");
        }
        return details.toString();
    }


}
