package display_package;

public class Touch_screen implements Display {
    String display_type;
    public Touch_screen(){
        display_type="touch screen";
    }
    @Override
    public String get_display(){
        return display_type;
    }
}
