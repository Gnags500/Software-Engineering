package factory_package;

import display_package.*;
public class DisplayFactory {
    public static Display createDisplay(String type) {
        switch(type.toLowerCase()) {
            case "lcd":
                return new lcd();
            case "led":
                return new led();
            case "oled":
                return new oled();
            case "touch_screen":
                return new Touch_screen();
            default:
                throw new IllegalArgumentException("Invalid display type.");
        }
    }
}

