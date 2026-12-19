
public class Seasonal  extends DiscountDecorator {
    OriginalPurchase p;
    public Seasonal  (Purchase p){
        super(p);
    }
    public double calculatePrice(){
        return p.calculatePrice()-100;
    }
}
