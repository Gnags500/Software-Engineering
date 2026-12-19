package factory_package;
import controller_package.*;

public class ControllerFactory {
    public static Controller createController(String type) {
        switch(type.toLowerCase()) {
            case "manual":
                return new Manual();
            case "touch":
                return new Touch();
            default:
                throw new IllegalArgumentException("Invalid controller type.");
        }
    }
}