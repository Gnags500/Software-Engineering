package food_package;

public class SingleItem implements MenuItem {

    private String name;
    private double price;
    private boolean free=false;

    public SingleItem(String name, double price) {
        this.name = name;
        this.price = price;
    }

    @Override
    public String getName() {
        return free ? name + " (Free!!!)" : name;
    }

    @Override
    public double getPrice() {
        return free ? 0 : price;
    }

    @Override
    public boolean isFree(){
        return free;
    }

    public void setFree() {
        this.free = true;
    }
}
