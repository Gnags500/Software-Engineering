package factory_package;

import internet_package.*;

public class InternetFactory {
    public static Internet createInternet(String type) {
        switch(type.toLowerCase()) {
            case "wifi":
                return new wifi();
            case "gsm":
                return new gsm();
            case "ethernet":
                return new ethernet();
            default:
                throw new IllegalArgumentException("Invalid internet type.");
        }
    }
}
