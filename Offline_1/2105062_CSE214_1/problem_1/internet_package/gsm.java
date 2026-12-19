package internet_package;

public class gsm implements Internet{
    String internet_system;
    public gsm(){
        internet_system= "gsm";
    }
    @Override
    public String get_internet(){
        return internet_system;
    }
}
