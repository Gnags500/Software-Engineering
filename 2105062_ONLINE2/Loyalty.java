public class Loyalty extends DiscountDecorator {
    OriginalPurchase p;
    public Loyalty(Purchase p){
        super(p);
    }
    public double calculatePrice(){
        return p.calculatePrice()*0.1;
    }
}
