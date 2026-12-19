public abstract class DiscountDecorator implements Purchase {
    Purchase p;
    public DiscountDecorator(Purchase  p){
        this.p=p;
    }
    public double calculatePrice(){
        return p.calculatePrice();
    }
}
