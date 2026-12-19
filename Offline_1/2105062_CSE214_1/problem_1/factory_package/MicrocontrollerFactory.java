// MicrocontrollerFactory.java
package factory_package;
import Microcontroller_package.*;
public class MicrocontrollerFactory {
    public static Microcontroller createMicrocontroller(String type) {
        switch(type.toLowerCase()) {
            case "atmega32":
                return new atmega32();
            case "arduino_mega":
                return new arduino_mega();
            case "raspberry_pi":
                return new raspberry_pi();
            default:
                throw new IllegalArgumentException("Invalid microcontroller type.");
        }
    }
}
