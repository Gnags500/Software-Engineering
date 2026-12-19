public class chinese_build implements builder{
    public String starter;
    public String maindish;
    public String dessert;

    public void set_starter(){
        this.starter="soup";
    }
    public void set_main(){
        this.maindish="Peking Duck";
    }
    public void set_dessert(){
        this.dessert=" Pudding";
    }
    public meal getMeal(){
        return new meal(starter, maindish, dessert);
    }
}
