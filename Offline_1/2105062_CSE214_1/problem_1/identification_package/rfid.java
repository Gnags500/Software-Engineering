package identification_package;

public class rfid implements Identification{
    String ticketing_method;
    
    public rfid(){
        ticketing_method= "rfid";
    }

    @Override
    public String get_Identification(){
       return ticketing_method;
    }
}
