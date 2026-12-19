
public class HighDiscount  extends DiscountDecorator {
    OriginalPurchase p;
    public HighDiscount (Purchase p){
        super(p);
    }
    public double calculatePrice(){
        //if(p.calculatePrice()>10000)
        return p.calculatePrice()*0.02;
        // else
        // return p.calculatePrice();
    }
}
