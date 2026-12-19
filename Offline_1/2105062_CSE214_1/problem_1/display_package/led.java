package display_package;

public class led implements Display{
    String display_type;
    public led(){
        display_type="led";
    }
    @Override
    public String get_display(){
        return display_type;
    }
}
