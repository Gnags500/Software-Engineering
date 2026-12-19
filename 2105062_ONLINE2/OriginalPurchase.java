public class OriginalPurchase implements Purchase{
    public double price;
    public OriginalPurchase(double d){
        this.price=d;
    }
    public double calculatePrice(){
        return this.price;
    }

}