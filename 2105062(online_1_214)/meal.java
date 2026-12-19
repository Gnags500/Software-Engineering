public class meal {
    public String starter;
    public String maindish;
    public String dessert;

    public meal(String s,String a, String b){
        this.starter=s;
        this.maindish=a;
        this.dessert=b;
    }

    public String get_details(){
        String s=" Starter: "+starter+" maindish: "+maindish+" dessert: "+dessert;
        return s;
    }
    
}
