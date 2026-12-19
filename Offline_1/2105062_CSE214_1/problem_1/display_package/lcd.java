package display_package;

public class lcd implements Display{
    String display_type;
    public lcd (){
        display_type="lcd";
    }
    @Override
    public String get_display(){
        return display_type;
    }
}
