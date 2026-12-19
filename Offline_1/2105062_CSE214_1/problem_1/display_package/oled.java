package display_package;

public class oled implements Display{
    String display_type;
    public oled(){
        display_type="oled";
    }
    @Override
    public String get_display(){
        return display_type;
    }
}
