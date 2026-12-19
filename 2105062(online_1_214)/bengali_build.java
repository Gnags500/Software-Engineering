public class bengali_build implements builder{
    public String starter;
    public String maindish;
    public String dessert;

    public void set_starter(){
        this.starter="vegetable";
    }
    public void set_main(){
        this.maindish="chicken curry";
    }
    public void set_dessert(){
        this.dessert="sweet curd";
    }
    public meal getMeal(){
        return new meal(starter, maindish, dessert);
    }
}
