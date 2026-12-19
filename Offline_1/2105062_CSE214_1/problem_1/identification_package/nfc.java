package identification_package;

public class nfc implements Identification {
    String ticketing_method;
    public nfc(){
        ticketing_method= "nfc";
    }

    @Override
    public String get_Identification(){
       return ticketing_method;
    }

    
}
