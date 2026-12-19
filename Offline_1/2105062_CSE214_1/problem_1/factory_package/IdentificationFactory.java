package factory_package;
import identification_package.*;

public class IdentificationFactory {
    public static Identification createIdentification(String type){
        switch(type.toLowerCase()){
            case "nfc":
            return new nfc();
           
            case "rfid":
            return new rfid();

            default:
            throw new IllegalArgumentException("Invalid identification type.");
           
        }
    }
}
